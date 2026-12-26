/// <reference types="node" />
/**
 * 音频 Step 5：程序化音频、调度辅助测试。
 *
 * 覆盖单音 / 波形 / 扫频 / 白噪声 / ADSR 包络合成、PCM → AudioBuffer 转换、
 * 相对调度时间、交叉淡变辅助，以及程序化资产与 when / loop 组合播放。
 */
import { strict as assert } from 'node:assert';
import {
    AudioSystem,
    createAudioBufferFromPcm,
    createAudioNoiseBuffer,
    createAudioToneBuffer,
    crossFadeAudioPlayback,
    resolveAudioPlayTime,
    synthesizeAudioNoise,
    synthesizeAudioTone,
} from '../src/audio';
import { setAudioContextFactory } from '../src/audio/audio-context-provider';
import { AudioAssetImpl } from '../src/asset/assets/audio-asset';
import {
    FakeAudioBuffer,
    createFakeAudioContextFactory,
} from './helpers/fake-audio-context';

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

function close(actual: number, expected: number, message: string, epsilon = 1e-5): void {
    assert.ok(
        Math.abs(actual - expected) < epsilon,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
}

function countZeroCrossings(samples: Float32Array): number {
    let crossings = 0;
    for (let i = 1; i < samples.length; i++) {
        const prev = samples[i - 1];
        const curr = samples[i];
        if ((prev <= 0 && curr > 0) || (prev >= 0 && curr < 0)) {
            crossings++;
        }
    }
    return crossings;
}

test('程序化合成：正弦 / 波形 / ADSR 包络 / 默认值与非法配置回退', () => {
    const sine = synthesizeAudioTone({
        frequency: 1,
        duration: 1,
        sampleRate: 100,
        volume: 1,
        waveform: 'sine',
    });
    assert.equal(sine.sampleRate, 100);
    assert.equal(sine.channels.length, 1);
    assert.equal(sine.channels[0].length, 100);
    close(sine.duration, 1, 'duration');
    close(sine.channels[0][0], 0, 'sine t=0');
    close(sine.channels[0][25], 1, 'sine t=0.25');
    close(sine.channels[0][50], 0, 'sine t=0.5');
    close(sine.channels[0][75], -1, 'sine t=0.75');

    const defaults = synthesizeAudioTone();
    assert.equal(defaults.sampleRate, 44100);
    assert.equal(defaults.channels.length, 1);
    assert.equal(defaults.channels[0].length, 11025);
    close(defaults.duration, 0.25, '默认时长');
    assert.ok(Math.max(...Array.from(defaults.channels[0]).map(Math.abs)) <= 0.5 + 1e-6);

    const fallback = synthesizeAudioTone({
        duration: 0,
        sampleRate: -1,
        channels: 0,
        frequency: -5,
        volume: Number.NaN,
    });
    assert.equal(fallback.sampleRate, 44100);
    assert.equal(fallback.channels.length, 1);
    assert.equal(fallback.channels[0].length, 11025);
    close(fallback.duration, 0.25, '回退时长');

    const stereo = synthesizeAudioTone({
        frequency: 1,
        duration: 0.1,
        sampleRate: 100,
        channels: 2,
        volume: 0.5,
        phase: 0.25,
    });
    assert.equal(stereo.channels.length, 2);
    assert.notStrictEqual(stereo.channels[0], stereo.channels[1]);
    assert.deepEqual(Array.from(stereo.channels[0]), Array.from(stereo.channels[1]));
    close(stereo.channels[0][0], 0.5, 'phase=0.25 时的首个正弦采样');

    const square = synthesizeAudioTone({
        waveform: 'square',
        frequency: 1,
        duration: 1,
        sampleRate: 100,
        volume: 1,
        duty: 0.25,
    });
    assert.equal(square.channels[0][0], 1);
    assert.equal(square.channels[0][24], 1);
    assert.equal(square.channels[0][25], -1);
    assert.equal(square.channels[0][99], -1);

    const triangle = synthesizeAudioTone({
        waveform: 'triangle',
        frequency: 1,
        duration: 1,
        sampleRate: 100,
        volume: 1,
    });
    close(triangle.channels[0][0], -1, '三角波起点');
    close(triangle.channels[0][25], 0, '三角波上升中段');
    close(triangle.channels[0][50], 1, '三角波峰值');
    close(triangle.channels[0][75], 0, '三角波下降中段');

    const saw = synthesizeAudioTone({
        waveform: 'sawtooth',
        frequency: 1,
        duration: 1,
        sampleRate: 100,
        volume: 1,
    });
    close(saw.channels[0][0], -1, '锯齿波起点');
    close(saw.channels[0][25], -0.5, '锯齿波 1/4');
    close(saw.channels[0][50], 0, '锯齿波中点');
    close(saw.channels[0][75], 0.5, '锯齿波 3/4');

    const env = synthesizeAudioTone({
        frequency: 1,
        duration: 1,
        sampleRate: 100,
        volume: 1,
        waveform: 'sine',
        envelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 0.2 },
    });
    const envSamples = env.channels[0];
    close(envSamples[0], 0, '包络起点');
    close(envSamples[5], Math.sin(Math.PI * 2 * 0.05) * 0.5, 'attack 半程');
    close(envSamples[20], Math.sin(Math.PI * 2 * 0.2) * 0.75, 'decay 半程');
    close(envSamples[40], Math.sin(Math.PI * 2 * 0.4) * 0.5, 'sustain');
    close(envSamples[90], Math.sin(Math.PI * 2 * 0.9) * 0.25, 'release 半程');
});

test('程序化合成：线性 / 指数扫频与确定性白噪声', () => {
    const fixed = synthesizeAudioTone({
        frequency: 10,
        duration: 1,
        sampleRate: 1000,
        volume: 1,
    });
    const linear = synthesizeAudioTone({
        frequency: 10,
        frequencyEnd: 100,
        sweep: 'linear',
        duration: 1,
        sampleRate: 1000,
        volume: 1,
    });
    const exponential = synthesizeAudioTone({
        frequency: 10,
        frequencyEnd: 100,
        sweep: 'exponential',
        duration: 1,
        sampleRate: 1000,
        volume: 1,
    });
    const fixedCrossings = countZeroCrossings(fixed.channels[0]);
    const linearCrossings = countZeroCrossings(linear.channels[0]);
    const exponentialCrossings = countZeroCrossings(exponential.channels[0]);
    assert.ok(linearCrossings > exponentialCrossings, `线性扫频过零数 ${linearCrossings} 应大于指数 ${exponentialCrossings}`);
    assert.ok(exponentialCrossings > fixedCrossings, `指数扫频过零数 ${exponentialCrossings} 应大于定频 ${fixedCrossings}`);

    const noiseA = synthesizeAudioNoise({
        duration: 0.1,
        sampleRate: 100,
        channels: 2,
        volume: 0.5,
        seed: 123,
    });
    const noiseB = synthesizeAudioNoise({
        duration: 0.1,
        sampleRate: 100,
        channels: 2,
        volume: 0.5,
        seed: 123,
    });
    const noiseC = synthesizeAudioNoise({
        duration: 0.1,
        sampleRate: 100,
        channels: 2,
        volume: 0.5,
        seed: 124,
    });
    assert.deepEqual(Array.from(noiseA.channels[0]), Array.from(noiseB.channels[0]));
    assert.deepEqual(Array.from(noiseA.channels[1]), Array.from(noiseB.channels[1]));
    assert.notDeepEqual(Array.from(noiseA.channels[0]), Array.from(noiseA.channels[1]));
    assert.notDeepEqual(Array.from(noiseA.channels[0]), Array.from(noiseC.channels[0]));
    for (const sample of noiseA.channels[0]) {
        assert.ok(sample >= -0.5 - 1e-6 && sample <= 0.5 + 1e-6);
    }

    const shapedNoise = synthesizeAudioNoise({
        duration: 0.2,
        sampleRate: 100,
        volume: 1,
        seed: 7,
        envelope: { attack: 0.1, sustain: 0.5 },
    });
    close(shapedNoise.channels[0][0], 0, '噪声包络起点');
    assert.ok(Math.abs(shapedNoise.channels[0][10]) <= 0.5 + 1e-6);
});

test('程序化音频：PCM 写入 AudioBuffer（目标复用 / 校验 / 系统默认创建）', () => {
    const pcm = synthesizeAudioTone({
        waveform: 'sine',
        frequency: 2,
        duration: 0.5,
        sampleRate: 100,
        channels: 2,
        volume: 1,
    });
    const target = new FakeAudioBuffer(2, 50, 100);
    const buffer = createAudioBufferFromPcm(pcm, target as unknown as AudioBuffer);
    assert.strictEqual(buffer, target);
    assert.deepEqual(Array.from(target.getChannelData(0)), Array.from(pcm.channels[0]));
    assert.deepEqual(Array.from(target.getChannelData(1)), Array.from(pcm.channels[1]));

    assert.throws(
        () => createAudioBufferFromPcm(pcm, new FakeAudioBuffer(1, 50, 100) as unknown as AudioBuffer),
        RangeError
    );
    assert.throws(
        () => createAudioBufferFromPcm(pcm, new FakeAudioBuffer(2, 49, 100) as unknown as AudioBuffer),
        RangeError
    );
    assert.throws(
        () => createAudioBufferFromPcm(pcm, new FakeAudioBuffer(2, 50, 200) as unknown as AudioBuffer),
        RangeError
    );
    assert.throws(
        () => createAudioBufferFromPcm({ sampleRate: 100, channels: [], duration: 0 }),
        /没有声道/
    );

    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = AudioSystem.instance;
        system.destroy();
        const toneBuffer = createAudioToneBuffer({
            frequency: 2,
            duration: 0.25,
            sampleRate: 100,
            volume: 1,
        });
        assert.equal(contexts.length, 1);
        assert.equal(toneBuffer.sampleRate, 100);
        assert.equal(toneBuffer.length, 25);
        assert.equal(toneBuffer.numberOfChannels, 1);
        const expected = synthesizeAudioTone({
            frequency: 2,
            duration: 0.25,
            sampleRate: 100,
            volume: 1,
        });
        const fakeBuffer = toneBuffer as unknown as FakeAudioBuffer;
        assert.deepEqual(Array.from(fakeBuffer.getChannelData(0)), Array.from(expected.channels[0]));

        const noiseBuffer = createAudioNoiseBuffer({
            duration: 0.1,
            sampleRate: 100,
            seed: 7,
            volume: 0.5,
        });
        assert.equal(noiseBuffer.length, 10);
        assert.equal(contexts.length, 1);
        system.destroy();
    } finally {
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
});

test('程序化音频：优先使用全局 AudioBuffer 构造函数且不创建 AudioContext', () => {
    const globalWithAudioBuffer = globalThis as unknown as { AudioBuffer?: unknown };
    const original = globalWithAudioBuffer.AudioBuffer;
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    class NativeAudioBuffer extends FakeAudioBuffer {
        public constructor(options: {
            length: number;
            numberOfChannels: number;
            sampleRate: number;
        }) {
            super(options.numberOfChannels, options.length, options.sampleRate);
        }
    }
    try {
        AudioSystem.instance.destroy();
        globalWithAudioBuffer.AudioBuffer = NativeAudioBuffer;
        const buffer = createAudioToneBuffer({
            duration: 0.1,
            sampleRate: 100,
            frequency: 2,
        });
        assert.ok(buffer instanceof NativeAudioBuffer);
        assert.equal(buffer.length, 10);
        assert.equal(buffer.numberOfChannels, 1);
        assert.equal(buffer.sampleRate, 100);
        assert.equal(contexts.length, 0);
        assert.equal(AudioSystem.instance.hasContext, false);
    } finally {
        if (original === undefined) {
            delete globalWithAudioBuffer.AudioBuffer;
        } else {
            globalWithAudioBuffer.AudioBuffer = original;
        }
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
});

test('调度辅助：currentTime / resolveAudioPlayTime / crossFadeAudioPlayback', async () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = AudioSystem.instance;
        system.destroy();
        assert.equal(system.currentTime, 0);
        assert.equal(system.hasContext, false);
        assert.equal(resolveAudioPlayTime(2, system), 2);
        assert.equal(system.hasContext, false);

        await system.unlock();
        const fake = contexts[0];
        fake.currentTime = 3.5;
        assert.equal(system.currentTime, 3.5);
        close(resolveAudioPlayTime(0.5, system), 4, '相对调度时间');
        close(resolveAudioPlayTime(-1, system), 3.5, '负延迟回退');
        close(resolveAudioPlayTime(Number.NaN, system), 3.5, '非法延迟回退');

        const asset = AudioAssetImpl.fromBuffer(new FakeAudioBuffer(1, 100, 100) as unknown as AudioBuffer);
        asset.retain();
        const from = asset.play({ volume: 0.8, loop: true });
        fake.currentTime = 4;
        const to = asset.play({ volume: 0.4, loop: true });
        const fromGain = fake.createdGains[1];
        const toGain = fake.createdGains[2];

        crossFadeAudioPlayback(from, to, { duration: 0.5 });
        assert.equal(from.volume, 0);
        assert.equal(from.state, 'playing');
        close(to.volume, 0.4, '目标句柄音量');
        assert.equal(fake.createdSources[0].stopCalls[0], 4.5);
        const fromRamp = fromGain.gain.scheduled.find(
            call => call.method === 'linearRampToValueAtTime' && call.value === 0
        );
        assert.ok(fromRamp);
        close(fromRamp!.time, 4.5, '源句柄淡出时间');
        const toRamp = toGain.gain.scheduled.find(
            call => call.method === 'linearRampToValueAtTime' && call.value === 0.4
        );
        assert.ok(toRamp);
        close(toRamp!.time, 4.5, '目标句柄淡入时间');

        fake.createdSources[0].triggerEnded();
        await Promise.resolve();
        assert.equal(from.state, 'stopped');

        fake.currentTime = 5;
        const from2 = asset.play({ volume: 0.6, loop: true });
        const to2 = asset.play({ volume: 0.2, loop: true });
        crossFadeAudioPlayback(from2, to2, { duration: 0 });
        assert.equal(from2.state, 'stopped');
        close(to2.volume, 0.2, '立即切换目标音量');
        assert.equal(to2.state, 'playing');
        crossFadeAudioPlayback(to2, to2, { duration: 1 });
        assert.equal(to2.state, 'playing');
        close(to2.volume, 0.2, '同句柄交叉淡变为空操作');

        to.stop();
        await Promise.resolve();
        asset.destroy();
    } finally {
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
});

test('程序化音频 + 定时 / 循环区间播放', async () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = AudioSystem.instance;
        system.destroy();
        const buffer = createAudioToneBuffer({
            frequency: 220,
            duration: 1,
            sampleRate: 100,
        });
        const asset = AudioAssetImpl.fromBuffer(buffer);
        asset.retain();
        const fake = contexts[0];
        fake.currentTime = 1;
        const playback = asset.play({
            when: 2,
            loop: true,
            loopStart: 0.2,
            loopEnd: 0.6,
            volume: 0.8,
        });
        const source = fake.createdSources[0];
        assert.equal(source.startCalls.length, 1);
        assert.equal(source.startCalls[0].when, 2);
        assert.equal(source.startCalls[0].offset, 0);
        assert.equal(source.loop, true);
        assert.equal(source.loopStart, 0.2);
        assert.equal(source.loopEnd, 0.6);

        fake.currentTime = 2.2;
        close(playback.currentTime, 0.2, '循环起点位置');
        fake.currentTime = 2.7;
        close(playback.currentTime, 0.3, '循环区间回绕位置');

        playback.stop();
        asset.destroy();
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
        console.error(`audio-procedural: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`audio-procedural: ${tests.length} tests passed`);
})();
