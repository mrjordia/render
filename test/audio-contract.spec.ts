/// <reference types="node" />
/**
 * 音频 Step 0 公共契约测试。
 *
 * 覆盖组件 / 系统常量、默认配置、音量与 dB 纯函数、总线名称、
 * voice 并发筛选、AudioSystem 配置注入 / 事件 / AudioContext 工厂。
 */
import { strict as assert } from 'node:assert';
import {
    AUDIO_DEFAULT_BUS_NAME,
    AUDIO_MASTER_BUS_NAME,
    AudioSystem,
    DEFAULT_AUDIO_CONE_INNER_ANGLE,
    DEFAULT_AUDIO_CONE_OUTER_ANGLE,
    DEFAULT_AUDIO_CONE_OUTER_GAIN,
    DEFAULT_AUDIO_DISTANCE_MODEL,
    DEFAULT_AUDIO_LATENCY_HINT,
    DEFAULT_AUDIO_LISTENER_PRIORITY,
    DEFAULT_AUDIO_MASTER_MUTE,
    DEFAULT_AUDIO_MASTER_VOLUME,
    DEFAULT_AUDIO_MAX_DISTANCE,
    DEFAULT_AUDIO_MAX_VOICES,
    DEFAULT_AUDIO_PANNING_MODEL,
    DEFAULT_AUDIO_REF_DISTANCE,
    DEFAULT_AUDIO_ROLLOFF_FACTOR,
    DEFAULT_AUDIO_SOURCE_AUTOPLAY,
    DEFAULT_AUDIO_SOURCE_BUS,
    DEFAULT_AUDIO_SOURCE_LOOP,
    DEFAULT_AUDIO_SOURCE_PLAYBACK_RATE,
    DEFAULT_AUDIO_SOURCE_PRIORITY,
    DEFAULT_AUDIO_SOURCE_VOLUME,
    DEFAULT_AUDIO_SPATIAL_MODE,
    audioDecibelsToGain,
    audioGainToDecibels,
    clampAudioVolume,
    normalizeAudioBusName,
    normalizeAudioMaxVoices,
    resolveAudioOutputGain,
    selectAudioVoices,
    setAudioContextFactory,
} from '../src/audio';
import type {
    AudioDistanceModel,
    AudioPanningModel,
    AudioPlaybackState,
    AudioSpatialMode,
    AudioSystemConfig,
    AudioSystemEventListener,
} from '../src/audio';
import { COMPONENT_TYPE, SYSTEM_PRIORITY, SYSTEM_TYPE } from '../src/constant';
import { createFakeAudioContextFactory } from './helpers/fake-audio-context';

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

test('音频组件 / 系统常量契约', () => {
    assert.notEqual(COMPONENT_TYPE.AUDIO_SOURCE, undefined);
    assert.notEqual(COMPONENT_TYPE.AUDIO_LISTENER, undefined);
    assert.notEqual(COMPONENT_TYPE.AUDIO_SOURCE, COMPONENT_TYPE.AUDIO_LISTENER);
    assert.equal(SYSTEM_TYPE.AUDIO, 'audio');
    assert.ok(SYSTEM_PRIORITY.AUDIO > SYSTEM_PRIORITY.TRANSFORM);
    assert.ok(SYSTEM_PRIORITY.AUDIO > SYSTEM_PRIORITY.CAMERA);
    assert.ok(SYSTEM_PRIORITY.AUDIO > SYSTEM_PRIORITY.LIGHT);
    assert.ok(SYSTEM_PRIORITY.AUDIO > SYSTEM_PRIORITY.PARTICLE);
    assert.ok(SYSTEM_PRIORITY.AUDIO < SYSTEM_PRIORITY.RENDER);
});

test('音频默认配置与枚举契约', () => {
    assert.equal(DEFAULT_AUDIO_LATENCY_HINT, 'interactive');
    assert.equal(DEFAULT_AUDIO_MASTER_VOLUME, 1);
    assert.equal(DEFAULT_AUDIO_MASTER_MUTE, false);
    assert.equal(DEFAULT_AUDIO_MAX_VOICES, 32);
    assert.equal(AUDIO_MASTER_BUS_NAME, 'master');
    assert.equal(AUDIO_DEFAULT_BUS_NAME, AUDIO_MASTER_BUS_NAME);
    assert.equal(DEFAULT_AUDIO_SOURCE_VOLUME, 1);
    assert.equal(DEFAULT_AUDIO_SOURCE_PLAYBACK_RATE, 1);
    assert.equal(DEFAULT_AUDIO_SOURCE_LOOP, false);
    assert.equal(DEFAULT_AUDIO_SOURCE_AUTOPLAY, false);
    assert.equal(DEFAULT_AUDIO_SOURCE_PRIORITY, 0);
    assert.equal(DEFAULT_AUDIO_SOURCE_BUS, AUDIO_DEFAULT_BUS_NAME);
    assert.equal(DEFAULT_AUDIO_SPATIAL_MODE, '2d');
    assert.equal(DEFAULT_AUDIO_PANNING_MODEL, 'equalpower');
    assert.equal(DEFAULT_AUDIO_DISTANCE_MODEL, 'inverse');
    assert.equal(DEFAULT_AUDIO_REF_DISTANCE, 1);
    assert.equal(DEFAULT_AUDIO_MAX_DISTANCE, 10000);
    assert.equal(DEFAULT_AUDIO_ROLLOFF_FACTOR, 1);
    assert.equal(DEFAULT_AUDIO_CONE_INNER_ANGLE, 360);
    assert.equal(DEFAULT_AUDIO_CONE_OUTER_ANGLE, 360);
    assert.equal(DEFAULT_AUDIO_CONE_OUTER_GAIN, 0);
    assert.equal(DEFAULT_AUDIO_LISTENER_PRIORITY, 0);

    const spatialModes: AudioSpatialMode[] = ['2d', '3d'];
    const distanceModels: AudioDistanceModel[] = ['linear', 'inverse', 'exponential'];
    const panningModels: AudioPanningModel[] = ['equalpower', 'HRTF'];
    const playbackStates: AudioPlaybackState[] = ['idle', 'playing', 'paused', 'stopped'];
    assert.equal(spatialModes.length, 2);
    assert.equal(distanceModels.length, 3);
    assert.equal(panningModels.length, 2);
    assert.equal(playbackStates.length, 4);

    const config: AudioSystemConfig = {
        latencyHint: DEFAULT_AUDIO_LATENCY_HINT,
        masterVolume: DEFAULT_AUDIO_MASTER_VOLUME,
        masterMute: DEFAULT_AUDIO_MASTER_MUTE,
        maxVoices: DEFAULT_AUDIO_MAX_VOICES,
    };
    assert.equal(config.maxVoices, 32);

    const onState: AudioSystemEventListener<'statechange'> = state => {
        const value: AudioContextState = state;
        void value;
    };
    const onUnlock: AudioSystemEventListener<'unlock'> = payload => {
        const value: undefined = payload;
        void value;
    };
    const onError: AudioSystemEventListener<'error'> = error => {
        const value: Error = error;
        void value;
    };
    assert.equal(typeof onState, 'function');
    assert.equal(typeof onUnlock, 'function');
    assert.equal(typeof onError, 'function');
});

test('音频纯函数：音量 / dB / 并发上限 / 总线名称', () => {
    assert.equal(clampAudioVolume(0.5), 0.5);
    assert.equal(clampAudioVolume(2), 1);
    assert.equal(clampAudioVolume(-1), 0);
    assert.equal(clampAudioVolume(Number.NaN, 0.3), 0.3);
    assert.equal(clampAudioVolume(Number.POSITIVE_INFINITY, 0.3), 0.3);
    assert.equal(clampAudioVolume(0.5, Number.NaN), 0.5);
    assert.equal(clampAudioVolume(5, Number.NaN), 1);

    assert.equal(resolveAudioOutputGain(0.5, false), 0.5);
    assert.equal(resolveAudioOutputGain(0.5, true), 0);
    assert.equal(resolveAudioOutputGain(2, false), 1);

    assert.equal(audioDecibelsToGain(0), 1);
    assert.ok(Math.abs(audioDecibelsToGain(-6) - 0.501187) < 1e-5);
    assert.equal(audioDecibelsToGain(-Infinity), 0);
    assert.equal(audioDecibelsToGain(Number.NaN), 1);
    assert.equal(audioGainToDecibels(1), 0);
    assert.equal(audioGainToDecibels(0), -Infinity);
    assert.equal(audioGainToDecibels(-1), -Infinity);
    assert.equal(audioGainToDecibels(Number.NaN), -Infinity);

    assert.equal(normalizeAudioMaxVoices(undefined), 32);
    assert.equal(normalizeAudioMaxVoices(Number.NaN), 32);
    assert.equal(normalizeAudioMaxVoices(Number.NaN, 8), 8);
    assert.equal(normalizeAudioMaxVoices(3.9), 3);
    assert.equal(normalizeAudioMaxVoices(-2), 0);
    assert.equal(normalizeAudioMaxVoices(Number.POSITIVE_INFINITY, 5), 5);

    assert.equal(normalizeAudioBusName(undefined), 'master');
    assert.equal(normalizeAudioBusName(null), 'master');
    assert.equal(normalizeAudioBusName(''), 'master');
    assert.equal(normalizeAudioBusName('   '), 'master');
    assert.equal(normalizeAudioBusName(' sfx '), 'sfx');
    assert.equal(normalizeAudioBusName('Music'), 'Music');
});

test('音频 voice 并发筛选：优先级 / 循环 / 新旧 / 边界', () => {
    const candidates = [
        { id: 'low', priority: 1, loop: false, age: 5 },
        { id: 'old-mid', priority: 2, loop: false, age: 40 },
        { id: 'loop-old', priority: 2, loop: true, age: 30 },
        { id: 'loop-new', priority: 2, loop: true, age: 2 },
        { id: 'new-mid', priority: 2, loop: false, age: 1 },
    ];
    const original = candidates.map(candidate => candidate.id);

    const three = selectAudioVoices(candidates, 3);
    assert.deepEqual(
        three.selected.map(candidate => candidate.id),
        ['loop-new', 'loop-old', 'new-mid']
    );
    assert.deepEqual(
        three.dropped.map(candidate => candidate.id),
        ['old-mid', 'low']
    );
    assert.deepEqual(candidates.map(candidate => candidate.id), original);

    const all = selectAudioVoices(candidates, 5);
    assert.equal(all.selected.length, 5);
    assert.equal(all.dropped.length, 0);

    const zero = selectAudioVoices(candidates, 0);
    assert.equal(zero.selected.length, 0);
    assert.deepEqual(
        zero.dropped.map(candidate => candidate.id),
        ['loop-new', 'loop-old', 'new-mid', 'old-mid', 'low']
    );

    const negative = selectAudioVoices(candidates, -1);
    assert.equal(negative.selected.length, 0);
    assert.equal(negative.dropped.length, 5);

    const invalid = selectAudioVoices(candidates, Number.NaN);
    assert.equal(invalid.selected.length, 5);
    assert.equal(invalid.dropped.length, 0);

    const empty = selectAudioVoices([], 4);
    assert.deepEqual(empty, { selected: [], dropped: [] });

    const ties = [
        { id: 'a', priority: 1, loop: false, age: 1 },
        { id: 'b', priority: 1, loop: false, age: 1 },
        { id: 'c', priority: 1, loop: false, age: 1 },
    ];
    assert.deepEqual(
        selectAudioVoices(ties, 2).selected.map(candidate => candidate.id),
        ['a', 'b']
    );

    const normalized = selectAudioVoices([
        { id: 'nan', priority: Number.NaN, loop: false, age: Number.NaN },
        { id: 'older', priority: 0, loop: false, age: -1 },
    ], 1);
    assert.deepEqual(normalized.selected.map(candidate => candidate.id), ['older']);
});

test('AudioSystem.configure：工厂注入、master gain、静音与重建', () => {
    const { factory, contexts, configs } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = new AudioSystem();
        system.configure({
            latencyHint: 'playback',
            masterVolume: 0.4,
            masterMute: true,
            maxVoices: 8,
        });
        assert.equal(system.hasContext, false);
        assert.equal(system.latencyHint, 'playback');
        assert.equal(system.masterVolume, 0.4);
        assert.equal(system.masterMute, true);
        assert.equal(system.maxVoices, 8);
        assert.equal(system.isUnlocked, false);

        const destination = system.destination;
        assert.equal(system.hasContext, true);
        assert.equal(contexts.length, 1);
        assert.equal((configs[0] as { latencyHint: string }).latencyHint, 'playback');
        const fakeContext = contexts[0];
        const gain = fakeContext.createdGains[0];
        assert.equal(destination, gain);
        assert.equal(gain.gain.value, 0);
        assert.ok(gain.connections.includes(fakeContext.destination));
        assert.equal(system.state, 'suspended');

        system.masterMute = false;
        assert.equal(gain.gain.value, 0.4);
        system.masterVolume = 0.75;
        assert.equal(gain.gain.value, 0.75);
        system.masterVolume = Number.NaN;
        assert.equal(system.masterVolume, 0.75);
        system.maxVoices = 3.9;
        assert.equal(system.maxVoices, 3);
        system.maxVoices = -2;
        assert.equal(system.maxVoices, 0);
        system.maxVoices = Number.POSITIVE_INFINITY;
        assert.equal(system.maxVoices, 0);

        system.destroy();
        assert.equal(system.hasContext, false);
        assert.equal(system.isUnlocked, false);
        assert.equal(gain.disconnected, true);

        system.configure({ latencyHint: 'balanced', maxVoices: 12 });
        void system.destination;
        assert.equal(contexts.length, 2);
        assert.equal(configs[1].latencyHint, 'balanced');
        assert.equal(contexts[1].createdGains[0].gain.value, 0.75);
        assert.equal(system.maxVoices, 12);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }
});

test('AudioSystem 单例可在首次创建前注入配置', () => {
    const { factory, contexts, configs } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = AudioSystem.instance;
        system.destroy();
        system.configure({
            latencyHint: 'playback',
            masterVolume: 0.35,
            masterMute: false,
            maxVoices: 12,
        });
        assert.equal(system.hasContext, false);
        assert.equal(system.maxVoices, 12);
        assert.equal(system.latencyHint, 'playback');
        void system.destination;
        assert.equal(contexts.length, 1);
        assert.equal(configs[0].latencyHint, 'playback');
        assert.equal(contexts[0].createdGains[0].gain.value, 0.35);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }
});

test('AudioSystem 事件：statechange / unlock / once / off', async () => {
    const { factory, contexts } = createFakeAudioContextFactory({ initialState: 'suspended' });
    setAudioContextFactory(factory);
    try {
        const system = new AudioSystem();
        const events: string[] = [];
        system.on('statechange', state => events.push(`state:${state}`));
        let unlockCount = 0;
        const unlockListener = () => { unlockCount++; };
        system.on('unlock', unlockListener);
        let onceCount = 0;
        system.once('unlock', () => { onceCount++; });

        await system.unlock();
        assert.equal(contexts.length, 1);
        assert.deepEqual(events, ['state:running']);
        assert.equal(unlockCount, 1);
        assert.equal(onceCount, 1);
        assert.equal(system.isUnlocked, true);

        await system.unlock();
        assert.deepEqual(events, ['state:running']);
        assert.equal(unlockCount, 1);

        await system.suspend();
        assert.deepEqual(events, ['state:running', 'state:suspended']);
        assert.equal(system.isUnlocked, false);

        await system.unlock();
        assert.deepEqual(events, ['state:running', 'state:suspended', 'state:running']);
        assert.equal(unlockCount, 2);
        assert.equal(onceCount, 1);

        system.off('unlock', unlockListener);
        await system.suspend();
        await system.unlock();
        assert.equal(unlockCount, 2);

        system.destroy();
        assert.equal(events[events.length - 1], 'state:closed');
        assert.equal(system.hasContext, false);

        await system.unlock();
        assert.equal(contexts.length, 2);
        assert.equal(events[events.length - 1], 'state:running');
        assert.equal(unlockCount, 2);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }
});

test('AudioSystem：解码成功 / error 事件 / AudioContext 失败降级', async () => {
    const decodeError = new Error('decode failed');
    const first = createFakeAudioContextFactory({ decodeError, sampleRate: 44100 });
    setAudioContextFactory(first.factory);
    try {
        const system = new AudioSystem();
        const errors: Error[] = [];
        system.on('error', error => errors.push(error));
        await assert.rejects(system.decode(new ArrayBuffer(8)), /decode failed/);
        assert.equal(errors.length, 1);
        assert.equal(errors[0].message, 'decode failed');
        assert.equal(first.contexts[0].decodeCalls, 1);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }

    const second = createFakeAudioContextFactory({ sampleRate: 44100 });
    setAudioContextFactory(second.factory);
    try {
        const system = new AudioSystem();
        const buffer = await system.decode(new ArrayBuffer(16));
        assert.equal(second.contexts[0].decodeCalls, 1);
        assert.equal(second.contexts[0].lastDecodedData?.byteLength, 16);
        assert.equal(buffer.sampleRate, 44100);
        const created = system.createBuffer(2, 128, 48000);
        assert.equal(created.numberOfChannels, 2);
        assert.equal(created.length, 128);
        assert.equal(created.sampleRate, 48000);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }

    setAudioContextFactory(() => {
        throw new Error('factory failed');
    });
    try {
        const system = new AudioSystem();
        const errors: Error[] = [];
        system.on('error', error => errors.push(error));
        assert.throws(() => system.context, /factory failed/);
        assert.equal(errors.length, 1);
        assert.equal(system.hasContext, false);
    } finally {
        setAudioContextFactory(null);
    }

    const g = globalThis as unknown as Record<string, unknown>;
    const prevAudioContext = g.AudioContext;
    const prevWebkitAudioContext = g.webkitAudioContext;
    g.AudioContext = undefined;
    g.webkitAudioContext = undefined;
    try {
        const system = new AudioSystem();
        const errors: Error[] = [];
        system.on('error', error => errors.push(error));
        assert.throws(() => system.context, /当前环境不支持 AudioContext/);
        assert.equal(errors.length, 1);
        assert.equal(system.hasContext, false);
    } finally {
        g.AudioContext = prevAudioContext;
        g.webkitAudioContext = prevWebkitAudioContext;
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
        console.error(`audio-contract: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`audio-contract: ${tests.length} tests passed`);
})();
