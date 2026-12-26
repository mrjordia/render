/// <reference types="node" />
/**
 * 音频 Step 4：voice 并发预算 / 抢占 / 统计与 Engine 音频生命周期绑定测试。
 *
 * 覆盖 AudioSystem.registerVoice 预算筛选与计数、AudioSourceComponent 受预算约束、
 * AudioLifecycleBinding 的 stop / start / destroy / 可见性暂停 / dispose 与 headless 降级。
 */
import { strict as assert } from 'node:assert';
import {
    AudioSystem,
    AudioSourceComponent,
    AudioLifecycleBinding,
} from '../src/audio';
import type {
    AudioPlaybackState,
    AudioVisibilityDocument,
    AudioVoiceHandle,
    EngineAudioConfig,
} from '../src/audio';
import { setAudioContextFactory } from '../src/audio/audio-context-provider';
import {
    DEFAULT_AUDIO_ENGINE_DESTROY_ON_DESTROY,
    DEFAULT_AUDIO_ENGINE_SUSPEND_ON_HIDDEN,
    DEFAULT_AUDIO_ENGINE_SUSPEND_ON_STOP,
} from '../src/audio/audio-types';
import { AudioAssetImpl } from '../src/asset/assets/audio-asset';
import { Entity } from '../src/core/entity';
import { FakeAudioBuffer, createFakeAudioContextFactory } from './helpers/fake-audio-context';

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

function makeBuffer(duration = 5): AudioBuffer {
    return new FakeAudioBuffer(2, Math.max(1, Math.round(duration * 100)), 100) as unknown as AudioBuffer;
}

class FakeVoice implements AudioVoiceHandle {
    public state: AudioPlaybackState = 'playing';
    public readonly ended: Promise<void>;
    public stopCalls = 0;
    private _resolve!: () => void;

    public constructor(public readonly id: string) {
        this.ended = new Promise<void>(resolve => {
            this._resolve = resolve;
        });
    }

    public stop(_fadeOut = 0): void {
        this.stopCalls++;
        if (this.state !== 'stopped') {
            this.state = 'stopped';
            this._resolve();
        }
    }
}

class FakeVisibilityDocument implements AudioVisibilityDocument {
    public hidden = false;
    public visibilityState = 'visible';
    private readonly _listeners = new Set<() => void>();

    public get listenerCount(): number {
        return this._listeners.size;
    }

    public addEventListener(_type: 'visibilitychange', listener: () => void): void {
        this._listeners.add(listener);
    }

    public removeEventListener(_type: 'visibilitychange', listener: () => void): void {
        this._listeners.delete(listener);
    }

    public setHidden(hidden: boolean): void {
        this.hidden = hidden;
        this.visibilityState = hidden ? 'hidden' : 'visible';
        for (const listener of Array.from(this._listeners)) {
            listener();
        }
    }
}

function resetAudioLifecycleState(): void {
    const system = new AudioSystem();
    const binding = new AudioLifecycleBinding({}, system, null);
    binding.onEngineDestroy();
}

test('EngineAudioConfig 默认值契约', () => {
    assert.equal(DEFAULT_AUDIO_ENGINE_SUSPEND_ON_STOP, true);
    assert.equal(DEFAULT_AUDIO_ENGINE_DESTROY_ON_DESTROY, true);
    assert.equal(DEFAULT_AUDIO_ENGINE_SUSPEND_ON_HIDDEN, false);
    const config: EngineAudioConfig = {
        masterVolume: 0.5,
        suspendOnEngineStop: false,
        destroyOnEngineDestroy: false,
        suspendOnHidden: true,
    };
    assert.equal(config.masterVolume, 0.5);
});

test('AudioSystem voice 预算：优先级抢占 / 拒绝 / 自动注销 / 统计', async () => {
    const system = new AudioSystem({ maxVoices: 2 });
    const v1 = new FakeVoice('v1');
    const v2 = new FakeVoice('v2');
    const v3 = new FakeVoice('v3');
    const v4 = new FakeVoice('v4');
    const v5 = new FakeVoice('v5');
    const v6 = new FakeVoice('v6');

    assert.equal(system.registerVoice(v1, { priority: 0, loop: false }), true);
    assert.equal(system.registerVoice(v2, { priority: 5, loop: false }), true);
    assert.equal(system.stats().activeVoices, 2);
    assert.equal(system.stats().totalPlayRequests, 2);
    assert.equal(system.stats().voicesAccepted, 2);
    assert.equal(system.stats().voicesDropped, 0);
    assert.equal(system.stats().voicesStolen, 0);

    // 新 voice 优先级高于最低的 v1：接受 v3 并抢占 v1
    assert.equal(system.registerVoice(v3, { priority: 1, loop: false }), true);
    assert.equal(v1.state, 'stopped');
    assert.equal(v1.stopCalls, 1);
    assert.equal(system.stats().activeVoices, 2);
    assert.equal(system.stats().totalPlayRequests, 3);
    assert.equal(system.stats().voicesAccepted, 3);
    assert.equal(system.stats().voicesStolen, 1);
    assert.equal(system.stats().voicesDropped, 0);

    // 低优先级新声音被拒绝
    assert.equal(system.registerVoice(v4, { priority: 0, loop: false }), false);
    assert.equal(v4.stopCalls, 0);
    assert.equal(system.stats().activeVoices, 2);
    assert.equal(system.stats().totalPlayRequests, 4);
    assert.equal(system.stats().voicesDropped, 1);

    // 已停止句柄直接拒绝
    const stopped = new FakeVoice('stopped');
    stopped.state = 'stopped';
    assert.equal(system.registerVoice(stopped, { priority: 100 }), false);
    assert.equal(system.stats().voicesDropped, 2);

    // 停止 v2 后 ended 自动注销
    v2.stop();
    await Promise.resolve();
    assert.equal(system.stats().activeVoices, 1);

    // 同优先级下循环 voice 优先保留
    system.maxVoices = 1;
    assert.equal(system.registerVoice(v5, { priority: 1, loop: true }), true);
    assert.equal(v3.state, 'stopped');
    assert.equal(system.stats().activeVoices, 1);
    assert.equal(system.stats().voicesStolen, 2);

    // maxVoices = 0 全部拒绝
    system.maxVoices = 0;
    assert.equal(system.registerVoice(v6, { priority: 100, loop: true }), false);
    assert.equal(system.stats().activeVoices, 1);
    assert.equal(system.stats().voicesDropped, 3);

    system.unregisterVoice(v5);
    assert.equal(system.stats().activeVoices, 0);
    const snapshot = system.stats();
    assert.equal(snapshot.maxVoices, 0);
    assert.equal(snapshot.buses, 0);
    assert.equal(snapshot.hasContext, false);
    assert.equal(snapshot.contextState, null);
    assert.equal(snapshot.masterVolume, 1);
    assert.equal(snapshot.masterMute, false);

    system.destroy();
    assert.equal(system.stats().totalPlayRequests, 0);
    assert.equal(system.stats().activeVoices, 0);
});

test('AudioSystem voice 预算：同优先级优先保留较新 voice', async () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = new AudioSystem({ maxVoices: 1 });
        await system.unlock();
        const fake = contexts[0];
        fake.currentTime = 0;
        const first = new FakeVoice('first');
        assert.equal(system.registerVoice(first, { priority: 1 }), true);
        fake.currentTime = 10;
        const second = new FakeVoice('second');
        assert.equal(system.registerVoice(second, { priority: 1 }), true);
        assert.equal(first.state, 'stopped');
        assert.equal(second.state, 'playing');
        assert.equal(system.stats().activeVoices, 1);
        assert.equal(system.stats().voicesStolen, 1);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }
});

test('AudioSourceComponent 受全局 voice 预算约束：抢占旧音效 / 拒绝低优先级并清理 Panner', async () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = AudioSystem.instance;
        system.destroy();
        system.configure({ maxVoices: 1 });
        const asset = AudioAssetImpl.fromBuffer(makeBuffer(5));
        asset.retain();

        const high = new AudioSourceComponent({ asset, priority: 5, spatial: { mode: '3d' } });
        const low = new AudioSourceComponent({ asset, priority: 1, spatial: { mode: '3d' } });
        const highEntity = new Entity('high');
        highEntity.addComponent(high);
        const lowEntity = new Entity('low');
        lowEntity.addComponent(low);

        const lowPlayback = low.play();
        assert.ok(lowPlayback);
        const highPlayback = high.play();
        assert.ok(highPlayback);
        assert.equal(lowPlayback.state, 'stopped');
        assert.equal(low.isPlaying, false);
        assert.equal(high.isPlaying, true);
        assert.equal(system.stats().activeVoices, 1);
        assert.equal(system.stats().voicesStolen, 1);
        assert.equal(system.stats().voicesAccepted, 2);

        await Promise.resolve();
        const fake = contexts[0];
        assert.equal(fake.createdPanners.length, 2);
        assert.equal(fake.createdPanners[0].disconnected, true);
        assert.equal(low.panner, null);

        const lower = new AudioSourceComponent({ asset, priority: 0, spatial: { mode: '3d' } });
        const lowerEntity = new Entity('lower');
        lowerEntity.addComponent(lower);
        const rejected = lower.play();
        assert.equal(rejected, null);
        assert.equal(lower.panner, null);
        assert.equal(lower.isPlaying, false);
        assert.equal(fake.createdPanners.length, 3);
        assert.equal(fake.createdPanners[2].disconnected, true);
        assert.equal(system.stats().voicesDropped, 1);

        high.stop();
        low.stop();
        lower.stop();
        await Promise.resolve();
        assert.equal(system.stats().activeVoices, 0);
        asset.destroy();
    } finally {
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
});

test('AudioLifecycleBinding：Engine stop/start 联动与配置开关', async () => {
    resetAudioLifecycleState();
    const first = createFakeAudioContextFactory();
    setAudioContextFactory(first.factory);
    try {
        const system = new AudioSystem();
        await system.unlock();
        const fake = first.contexts[0];
        assert.equal(fake.state, 'running');
        const binding = new AudioLifecycleBinding(
            {
                suspendOnEngineStop: true,
                destroyOnEngineDestroy: true,
                suspendOnHidden: false,
            },
            system,
            null
        );
        binding.onEngineStart();
        binding.onEngineStop();
        assert.equal(fake.state, 'suspended');
        binding.onEngineStart();
        assert.equal(fake.state, 'running');
        binding.onEngineDestroy();
        assert.equal(system.hasContext, false);
    } finally {
        setAudioContextFactory(null);
    }

    resetAudioLifecycleState();
    const second = createFakeAudioContextFactory();
    setAudioContextFactory(second.factory);
    try {
        const system = new AudioSystem();
        await system.unlock();
        const fake = second.contexts[0];
        const binding = new AudioLifecycleBinding(
            { suspendOnEngineStop: false, destroyOnEngineDestroy: false },
            system,
            null
        );
        binding.onEngineStart();
        binding.onEngineStop();
        assert.equal(fake.state, 'running');
        binding.onEngineDestroy();
        assert.equal(system.hasContext, true);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }
});

test('AudioLifecycleBinding：可见性暂停 / 恢复、dispose 与 headless 降级', async () => {
    resetAudioLifecycleState();
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    const doc = new FakeVisibilityDocument();
    try {
        const system = new AudioSystem();
        await system.unlock();
        const fake = contexts[0];
        assert.equal(fake.state, 'running');
        const binding = new AudioLifecycleBinding(
            {
                suspendOnHidden: true,
                suspendOnEngineStop: false,
                destroyOnEngineDestroy: true,
            },
            system,
            doc
        );
        assert.equal(doc.listenerCount, 1);
        binding.onEngineStart();
        doc.setHidden(true);
        assert.equal(fake.state, 'suspended');
        doc.setHidden(false);
        assert.equal(fake.state, 'running');

        binding.onEngineStop();
        doc.setHidden(true);
        assert.equal(fake.state, 'suspended');
        doc.setHidden(false);
        assert.equal(fake.state, 'suspended', '引擎未运行时仅清除待恢复状态前的暂停保持');
        binding.onEngineStart();
        assert.equal(fake.state, 'running');

        binding.dispose();
        assert.equal(doc.listenerCount, 0);
        assert.equal(system.hasContext, true);
        doc.setHidden(true);
        assert.equal(fake.state, 'running');

        binding.onEngineDestroy();
        assert.equal(system.hasContext, false);
    } finally {
        setAudioContextFactory(null);
    }

    const headless = new AudioLifecycleBinding(
        { suspendOnHidden: true, destroyOnEngineDestroy: true },
        new AudioSystem(),
        null
    );
    headless.onEngineStart();
    headless.onEngineStop();
    headless.onEngineDestroy();
    assert.ok(true);
});

(async () => {
    let failed = 0;
    for (const [name, run] of tests) {
        try {
            await run();
            console.log(`  ok - ${name}`);
        } catch (error) {
            failed++;
            console.error(`  FAIL - ${name}`);
            console.error(error);
        }
    }
    if (failed > 0) {
        console.error(`audio-voice-lifecycle: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`audio-voice-lifecycle: ${tests.length} tests passed`);
})();
