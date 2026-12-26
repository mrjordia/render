/// <reference types="node" />
/**
 * 音频 Step 2 总线 / 混音测试。
 *
 * 覆盖 AudioBus 增益与淡变、AudioSystem 主总线 / 子总线链路、命名归一化、
 * 移除 / 重建与播放句柄按 bus 路由。
 */
import { strict as assert } from 'node:assert';
import { AudioBus } from '../src/audio/audio-bus';
import { AudioSystem } from '../src/audio/audio-system';
import { setAudioContextFactory } from '../src/audio/audio-context-provider';
import { AudioAssetImpl } from '../src/asset/assets/audio-asset';
import {
    FakeAudioBuffer,
    FakeAudioContext,
    FakeGainNode,
    createFakeAudioContextFactory,
} from './helpers/fake-audio-context';
import { FakeAudioElement } from './helpers/fake-audio-element';

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

function makeBuffer(duration = 2): AudioBuffer {
    return new FakeAudioBuffer(2, Math.max(1, Math.round(duration * 100)), 100) as unknown as AudioBuffer;
}

test('AudioBus：增益 / 静音 / 淡变 / 销毁', () => {
    const fake = new FakeAudioContext();
    fake.currentTime = 1;
    const context = fake as unknown as AudioContext;
    const destination = fake.destination as unknown as AudioNode;
    const bus = new AudioBus('  sfx ', context, destination, { volume: 0.5 });

    assert.equal(bus.name, 'sfx');
    assert.equal(bus.volume, 0.5);
    assert.equal(bus.muted, false);
    assert.equal(bus.isDestroyed, false);
    const gain = bus.gainNode as unknown as FakeGainNode;
    assert.equal(fake.createdGains[0], gain);
    assert.equal(gain.gain.value, 0.5);
    assert.ok(gain.connections.includes(destination));

    bus.setVolume(0.8, 0.5);
    assert.equal(bus.volume, 0.8);
    assert.equal(gain.gain.value, 0.8);
    assert.ok(gain.gain.scheduled.some(
        item => item.method === 'linearRampToValueAtTime' && item.value === 0.8 && item.time === 1.5
    ));

    bus.setMuted(true, 0.25);
    assert.equal(bus.muted, true);
    assert.equal(gain.gain.value, 0);
    assert.ok(gain.gain.scheduled.some(
        item => item.method === 'linearRampToValueAtTime' && item.value === 0 && item.time === 1.25
    ));

    bus.volume = 0.3;
    assert.equal(bus.volume, 0.3);
    assert.equal(gain.gain.value, 0);
    bus.muted = false;
    assert.equal(gain.gain.value, 0.3);

    bus.setVolume(Number.NaN);
    assert.equal(bus.volume, 0.3);
    assert.equal(gain.gain.value, 0.3);

    bus.destroy();
    assert.equal(bus.isDestroyed, true);
    assert.equal(gain.disconnected, true);
    bus.setVolume(0.9);
    assert.equal(bus.volume, 0.3);
    bus.destroy();
});

test('AudioSystem：主总线 / 子总线 / 静音叠乘 / 移除与重建', () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = new AudioSystem();
        system.configure({ masterVolume: 0.5, masterMute: false });
        assert.equal(system.hasBus('master'), false);
        assert.equal(system.hasBus('music'), false);

        const master = system.getBus();
        assert.equal(master.name, 'master');
        assert.equal(system.hasBus('master'), true);
        assert.equal(system.hasBus('music'), false);
        assert.equal(contexts.length, 1);
        const fake = contexts[0];
        const masterGain = master.gainNode as unknown as FakeGainNode;
        assert.equal(fake.createdGains[0], masterGain);
        assert.equal(masterGain.gain.value, 0.5);
        assert.ok(masterGain.connections.includes(fake.destination));
        assert.equal(system.getBus('   '), master);
        assert.equal(system.getBus('master'), master);

        system.masterVolume = 0.8;
        assert.equal(master.volume, 0.8);
        assert.equal(masterGain.gain.value, 0.8);
        system.setMasterVolume(0.4, 0.25);
        assert.equal(master.volume, 0.4);
        assert.ok(masterGain.gain.scheduled.some(
            item => item.method === 'linearRampToValueAtTime' && item.value === 0.4 && item.time === 0.25
        ));

        system.masterMute = true;
        assert.equal(master.muted, true);
        assert.equal(masterGain.gain.value, 0);
        system.masterMute = false;
        assert.equal(masterGain.gain.value, 0.4);

        const music = system.getBus('music');
        assert.equal(music.name, 'music');
        assert.equal(system.getBus(' music '), music);
        assert.equal(system.hasBus('music'), true);
        const musicGain = music.gainNode as unknown as FakeGainNode;
        assert.notEqual(musicGain, masterGain);
        assert.ok(musicGain.connections.includes(masterGain));
        music.volume = 0.25;
        assert.equal(musicGain.gain.value, 0.25);
        assert.deepEqual(system.busNames, ['master', 'music']);

        system.masterMute = true;
        assert.equal(masterGain.gain.value, 0);
        assert.equal(musicGain.gain.value, 0.25);
        system.masterMute = false;

        assert.equal(system.removeBus('master'), false);
        assert.equal(system.removeBus('music'), true);
        assert.equal(music.isDestroyed, true);
        assert.equal(musicGain.disconnected, true);
        assert.equal(system.hasBus('music'), false);
        const recreated = system.getBus('music');
        assert.notEqual(recreated, music);
        assert.equal(system.removeBus('music'), true);

        system.masterVolume = 0.6;
        system.masterMute = true;
        system.getBus('sfx');
        system.destroy();
        assert.equal(system.hasContext, false);
        assert.equal(system.hasBus('master'), false);
        assert.equal(system.busNames.length, 0);

        const master2 = system.getBus('master');
        assert.equal(contexts.length, 2);
        assert.equal(master2.volume, 0.6);
        assert.equal(master2.muted, true);
        assert.equal(master2.gainNode.gain.value, 0);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }
});

test('AudioAsset：解码 / 流式播放按 bus 路由到统一输出链路', async () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = AudioSystem.instance;
        system.destroy();
        system.configure({ masterVolume: 0.5, masterMute: false });

        const bufferAsset = AudioAssetImpl.fromBuffer(makeBuffer(2));
        const bufferPlayback = bufferAsset.play({ bus: 'music', volume: 1 });
        const fake = contexts[0];
        const masterBus = system.getBus('master');
        const musicBus = system.getBus('music');
        const masterGainNode = masterBus.gainNode as unknown as FakeGainNode;
        const musicGainNode = musicBus.gainNode as unknown as FakeGainNode;
        assert.equal(fake.createdGains[0], masterGainNode);
        assert.equal(fake.createdGains[1], musicGainNode);
        const playbackGain = fake.createdGains[2];
        assert.ok(playbackGain.connections.includes(musicGainNode));
        assert.ok(musicGainNode.connections.includes(masterGainNode));
        assert.ok(masterGainNode.connections.includes(fake.destination));
        bufferPlayback.stop();
        await bufferPlayback.ended;

        const streamAsset = AudioAssetImpl.fromElement(new FakeAudioElement() as unknown as HTMLAudioElement);
        const streamPlayback = streamAsset.play({ bus: 'music', volume: 1 });
        assert.equal(fake.createdMediaSources.length, 1);
        const streamGain = fake.createdGains[3];
        assert.ok(streamGain.connections.includes(musicGainNode));
        assert.ok(fake.createdMediaSources[0].connections.includes(streamGain));
        streamPlayback.stop();
        await streamPlayback.ended;

        const defaultAsset = AudioAssetImpl.fromBuffer(makeBuffer(1));
        const defaultPlayback = defaultAsset.play();
        const defaultGain = fake.createdGains[4];
        assert.ok(defaultGain.connections.includes(masterGainNode));
        defaultPlayback.stop();
        await defaultPlayback.ended;

        bufferAsset.destroy();
        streamAsset.destroy();
        defaultAsset.destroy();
    } finally {
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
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
        console.error(`audio-bus: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`audio-bus: ${tests.length} tests passed`);
})();
