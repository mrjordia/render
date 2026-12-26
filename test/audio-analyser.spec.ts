/// <reference types="node" />
/**
 * 音频 Step 5：可选分析器测试。
 *
 * 覆盖 AudioAnalyser 的旁路接线（不改变原输出连接）、配置归一化、频谱 / 时域数据查询、
 * 目标数组校验、removeAnalyser / removeBus / destroy 生命周期清理，以及默认不创建分析器。
 */
import { strict as assert } from 'node:assert';
import {
    AudioAnalyser,
    AudioSystem,
    normalizeAudioFftSize,
} from '../src/audio';
import { setAudioContextFactory } from '../src/audio/audio-context-provider';
import {
    FakeAudioNode,
    FakeGainNode,
    createFakeAudioContextFactory,
} from './helpers/fake-audio-context';

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

test('AudioAnalyser：旁路接线 / 配置 / 频谱与时域查询 / 释放只断开旁路连接', () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = new AudioSystem();
        assert.equal(system.stats().analysers, 0);
        assert.equal(system.hasContext, false);

        const analyser = system.getAnalyser('music', {
            fftSize: 256,
            smoothingTimeConstant: 0.5,
            minDecibels: -70,
            maxDecibels: -20,
        });
        const fake = contexts[0];
        assert.equal(fake.createdAnalysers.length, 1);
        const node = fake.createdAnalysers[0];
        assert.strictEqual(analyser.node, node);
        assert.equal(analyser.isDisposed, false);
        assert.equal(analyser.fftSize, 256);
        assert.equal(analyser.frequencyBinCount, 128);
        assert.equal(analyser.smoothingTimeConstant, 0.5);
        assert.equal(analyser.minDecibels, -70);
        assert.equal(analyser.maxDecibels, -20);
        assert.equal(node.fftSize, 256);
        assert.equal(node.smoothingTimeConstant, 0.5);
        assert.equal(node.minDecibels, -70);
        assert.equal(node.maxDecibels, -20);

        assert.equal(system.hasAnalyser('music'), true);
        assert.equal(system.hasAnalyser('master'), false);
        assert.deepEqual(system.analyserNames, ['music']);
        assert.equal(system.stats().analysers, 1);

        const masterBus = system.getBus('master');
        const musicBus = system.getBus('music');
        const musicGain = musicBus.gainNode as unknown as FakeGainNode;
        const silentGain = node.connections[0] as FakeGainNode;
        assert.ok(silentGain);
        assert.equal(silentGain.gain.value, 0);
        assert.ok(musicGain.connections.includes(masterBus.destination));
        assert.ok(musicGain.connections.includes(node));
        assert.ok(node.connections.includes(silentGain));
        assert.ok(silentGain.connections.includes(masterBus.destination));

        assert.strictEqual(system.getAnalyser('music', { fftSize: 512 }), analyser);
        assert.equal(analyser.fftSize, 256);

        const frequency = analyser.getFrequencyData();
        assert.equal(frequency.length, 128);
        assert.equal(node.frequencyCalls, 1);
        assert.equal(frequency[0], -80);
        const frequencyAgain = analyser.getFrequencyData();
        assert.strictEqual(frequencyAgain, frequency);
        assert.equal(node.frequencyCalls, 2);

        const customFrequency = new Float32Array(256);
        const returnedFrequency = analyser.getFrequencyData(customFrequency);
        assert.strictEqual(returnedFrequency, customFrequency);
        assert.equal(customFrequency[0], -80);
        assert.equal(customFrequency[128], 0);
        assert.throws(() => analyser.getFrequencyData(new Float32Array(127)), RangeError);

        const bytes = analyser.getByteFrequencyData();
        assert.equal(bytes.length, 128);
        assert.equal(bytes[0], 0);
        assert.equal(bytes[1], 4);
        assert.strictEqual(analyser.getByteFrequencyData(), bytes);
        assert.throws(() => analyser.getByteFrequencyData(new Uint8Array(1)), RangeError);

        const timeDomain = analyser.getTimeDomainData();
        assert.equal(timeDomain.length, 256);
        assert.ok(Math.abs(timeDomain[64] - 1) < 1e-6);
        assert.strictEqual(analyser.getTimeDomainData(), timeDomain);
        assert.throws(() => analyser.getTimeDomainData(new Float32Array(255)), RangeError);

        analyser.fftSize = 512;
        assert.equal(analyser.fftSize, 512);
        assert.equal(analyser.frequencyBinCount, 256);
        assert.equal(analyser.getFrequencyData().length, 256);
        analyser.fftSize = 300;
        assert.equal(analyser.fftSize, 512);
        analyser.smoothingTimeConstant = 1.5;
        assert.equal(analyser.smoothingTimeConstant, 1);
        analyser.smoothingTimeConstant = Number.NaN;
        assert.equal(analyser.smoothingTimeConstant, 1);
        analyser.maxDecibels = -100;
        assert.equal(analyser.minDecibels, -70);
        assert.equal(analyser.maxDecibels, -69);
        analyser.minDecibels = 0;
        assert.equal(analyser.minDecibels, -70);

        assert.equal(system.removeAnalyser('music'), true);
        assert.equal(analyser.isDisposed, true);
        assert.equal(system.hasAnalyser('music'), false);
        assert.equal(system.removeAnalyser('music'), false);
        assert.equal(system.stats().analysers, 0);
        assert.deepEqual(system.analyserNames, []);
        assert.equal(musicGain.connections.includes(node), false);
        assert.equal(musicGain.connections.includes(masterBus.destination), true);
        assert.equal(musicGain.disconnected, false);
        assert.equal(node.disconnected, true);
        assert.equal(silentGain.disconnected, true);
        assert.throws(() => analyser.getFrequencyData(), /已释放/);
        analyser.fftSize = 1024;
        assert.equal(analyser.fftSize, 512);

        system.destroy();
    } finally {
        setAudioContextFactory(null);
    }
});

test('AudioAnalyser：主总线 / 移除总线 / 系统销毁清理与 currentTime', () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        const system = new AudioSystem();
        assert.equal(system.currentTime, 0);
        assert.equal(system.hasContext, false);
        assert.equal(system.stats().analysers, 0);

        const masterAnalyser = system.getAnalyser();
        assert.equal(system.hasAnalyser('master'), true);
        const childAnalyser = system.getAnalyser('sfx');
        assert.equal(system.stats().analysers, 2);

        const fake = contexts[0];
        const masterNode = fake.createdAnalysers[0];
        const childNode = fake.createdAnalysers[1];
        const silentMaster = masterNode.connections[0] as FakeGainNode;
        const silentChild = childNode.connections[0] as FakeGainNode;
        assert.ok(silentMaster && silentChild);
        assert.equal(silentMaster.gain.value, 0);
        assert.equal(silentChild.gain.value, 0);
        assert.ok(silentMaster.connections.includes(fake.destination));

        const childBus = system.getBus('sfx');
        const childGain = childBus.gainNode as unknown as FakeGainNode;
        assert.ok(childGain.connections.includes(childNode));

        assert.equal(system.removeBus('sfx'), true);
        assert.equal(childAnalyser.isDisposed, true);
        assert.equal(system.hasAnalyser('sfx'), false);
        assert.equal(masterAnalyser.isDisposed, false);
        assert.equal(system.stats().analysers, 1);
        assert.equal(childNode.disconnected, true);
        assert.equal(silentChild.disconnected, true);
        assert.equal(childGain.disconnected, true);

        fake.currentTime = 4.25;
        assert.equal(system.currentTime, 4.25);
        system.destroy();
        assert.equal(masterAnalyser.isDisposed, true);
        assert.equal(system.hasAnalyser('master'), false);
        assert.equal(system.stats().analysers, 0);
        assert.equal(system.currentTime, 0);
        assert.equal(system.hasContext, false);
    } finally {
        setAudioContextFactory(null);
    }
});

test('AudioAnalyser：FFT 归一化与不支持的上下文报错', () => {
    assert.equal(normalizeAudioFftSize(64), 64);
    assert.equal(normalizeAudioFftSize(256), 256);
    assert.equal(normalizeAudioFftSize(32768), 32768);
    assert.equal(normalizeAudioFftSize(300), 1024);
    assert.equal(normalizeAudioFftSize(16), 1024);
    assert.equal(normalizeAudioFftSize(65536), 1024);
    assert.equal(normalizeAudioFftSize(Number.NaN), 1024);
    assert.equal(normalizeAudioFftSize(undefined), 1024);
    assert.equal(normalizeAudioFftSize(100, 512), 512);
    assert.equal(normalizeAudioFftSize(64, 128), 64);

    assert.throws(
        () => new AudioAnalyser({
            context: {} as AudioContext,
            source: new FakeAudioNode() as unknown as AudioNode,
            destination: new FakeAudioNode() as unknown as AudioNode,
        }),
        /不支持 createAnalyser/
    );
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
        console.error(`audio-analyser: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`audio-analyser: ${tests.length} tests passed`);
})();
