/// <reference types="node" />
/**
 * 音频 Step 1 播放句柄测试。
 *
 * 覆盖解码播放状态机（when / pause / resume / seek / 速率 / 循环区间 / 淡出）、
 * 流式播放的 AudioContext 路由与独立元素并发、流式直接播放回退。
 */
import { strict as assert } from 'node:assert';
import { AudioBufferPlayback, MediaElementPlayback } from '../src/audio/audio-playback';
import { AudioAssetImpl } from '../src/asset/assets/audio-asset';
import { AudioSystem } from '../src/audio/audio-system';
import { setAudioContextFactory } from '../src/audio/audio-context-provider';
import {
    FakeAudioBuffer,
    FakeAudioContext,
    createFakeAudioContextFactory,
} from './helpers/fake-audio-context';
import { FakeAudioElement } from './helpers/fake-audio-element';

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

function makeBuffer(duration = 10): AudioBuffer {
    return new FakeAudioBuffer(2, Math.max(1, Math.round(duration * 100)), 100) as unknown as AudioBuffer;
}

function createFakeContext(): {
    fake: FakeAudioContext;
    context: AudioContext;
    destination: AudioNode;
} {
    const fake = new FakeAudioContext();
    return {
        fake,
        context: fake as unknown as AudioContext,
        destination: fake.destination as unknown as AudioNode,
    };
}

test('AudioBufferPlayback 状态机：when / pause / resume / seek / currentTime', async () => {
    const { fake, context, destination } = createFakeContext();
    fake.currentTime = 5;
    const buffer = makeBuffer(10);
    let endedCount = 0;
    const playback = new AudioBufferPlayback(
        context,
        destination,
        buffer,
        { offset: 1, playbackRate: 2, when: 6, volume: 0.5, fadeIn: 0.5 },
        () => { endedCount++; }
    );

    assert.equal(playback.state, 'playing');
    assert.equal(playback.duration, 10);
    assert.equal(playback.loop, false);
    assert.equal(playback.playbackRate, 2);
    assert.equal(playback.currentTime, 1);
    assert.equal(fake.createdGains.length, 1);
    const gain = fake.createdGains[0];
    assert.ok(gain.connections.includes(fake.destination));
    assert.ok(gain.gain.scheduled.some(
        item => item.method === 'setValueAtTime' && item.time === 6 && item.value === 0
    ));
    assert.ok(gain.gain.scheduled.some(
        item => item.method === 'linearRampToValueAtTime' && item.time === 6.5 && item.value === 0.5
    ));

    const source1 = fake.createdSources[0];
    assert.equal(source1.buffer, buffer);
    assert.equal(source1.loop, false);
    assert.equal(source1.playbackRate.value, 2);
    assert.deepEqual(source1.startCalls, [{ when: 6, offset: 1 }]);
    assert.ok(source1.connections.includes(gain));
    assert.notEqual(source1.onended, null);

    fake.currentTime = 5.5;
    assert.equal(playback.currentTime, 1);
    fake.currentTime = 6.5;
    assert.equal(playback.currentTime, 2);

    playback.pause();
    assert.equal(playback.state, 'paused');
    assert.equal(playback.currentTime, 2);
    assert.equal(source1.onended, null);
    assert.ok(source1.stopCalls.length >= 1);
    assert.equal(source1.disconnected, true);
    playback.pause();
    fake.currentTime = 9;
    assert.equal(playback.currentTime, 2);

    playback.setPlaybackRate(3);
    assert.equal(playback.playbackRate, 3);
    assert.equal(playback.currentTime, 2);

    playback.resume();
    assert.equal(playback.state, 'playing');
    const source2 = fake.createdSources[1];
    assert.deepEqual(source2.startCalls, [{ when: 9, offset: 2 }]);
    assert.equal(source2.playbackRate.value, 3);
    fake.currentTime = 10;
    assert.equal(playback.currentTime, 5);

    playback.seek(7);
    assert.equal(playback.currentTime, 7);
    assert.equal(source2.onended, null);
    const source3 = fake.createdSources[2];
    assert.deepEqual(source3.startCalls, [{ when: 10, offset: 7 }]);
    fake.currentTime = 10.5;
    assert.equal(playback.currentTime, 8.5);

    playback.setVolume(0.25, 0.5);
    assert.equal(playback.volume, 0.25);
    assert.equal(gain.gain.value, 0.25);
    assert.ok(gain.gain.scheduled.some(
        item => item.method === 'linearRampToValueAtTime' && item.value === 0.25 && item.time === 11
    ));

    playback.stop();
    assert.equal(playback.state, 'stopped');
    assert.equal(endedCount, 1);
    await playback.ended;

    playback.stop();
    playback.pause();
    playback.resume();
    playback.seek(1);
    playback.setVolume(0.5);
    assert.equal(playback.state, 'stopped');
    assert.equal(endedCount, 1);
    assert.equal(fake.createdSources.length, 3);
});

test('AudioBufferPlayback 循环区间、淡出停止与自然结束', async () => {
    const { fake, context, destination } = createFakeContext();
    let endedCount = 0;
    const playback = new AudioBufferPlayback(
        context,
        destination,
        makeBuffer(10),
        { loop: true, loopStart: 2, loopEnd: 6, playbackRate: 1 },
        () => { endedCount++; }
    );
    const source = fake.createdSources[0];
    assert.equal(source.loop, true);
    assert.equal(source.loopStart, 2);
    assert.equal(source.loopEnd, 6);

    fake.currentTime = 3;
    assert.equal(playback.currentTime, 3);
    fake.currentTime = 7;
    assert.equal(playback.currentTime, 3);
    fake.currentTime = 10;
    assert.equal(playback.currentTime, 2);
    fake.currentTime = 12.5;
    assert.equal(playback.currentTime, 4.5);

    playback.stop(0.5);
    assert.equal(playback.state, 'playing');
    assert.equal(fake.createdGains[0].gain.value, 0);
    assert.ok(source.stopCalls.includes(13));
    source.triggerEnded();
    assert.equal(playback.state, 'stopped');
    assert.equal(endedCount, 1);
    await playback.ended;

    const second = new AudioBufferPlayback(
        context,
        destination,
        makeBuffer(10),
        { loop: true, loopStart: 8, loopEnd: 3 }
    );
    const secondSource = fake.createdSources[1];
    assert.equal(secondSource.loopStart, 0);
    assert.equal(secondSource.loopEnd, 10);
    second.stop();
    await second.ended;

    const third = new AudioBufferPlayback(context, destination, makeBuffer(4), { loop: false });
    fake.currentTime = 100;
    const thirdSource = fake.createdSources[2];
    assert.equal(third.currentTime, 4);
    thirdSource.triggerEnded();
    assert.equal(third.state, 'stopped');
    assert.equal(third.currentTime, 4);
    assert.equal(third.ended !== undefined, true);
    await third.ended;
});

test('AudioBufferPlayback 播放中调整速率与非法值回退', () => {
    const { fake, context, destination } = createFakeContext();
    fake.currentTime = 2;
    const playback = new AudioBufferPlayback(
        context,
        destination,
        makeBuffer(10),
        { playbackRate: 2, offset: 1 }
    );
    assert.equal(playback.currentTime, 1);
    fake.currentTime = 3;
    assert.equal(playback.currentTime, 3);

    playback.setPlaybackRate(4);
    assert.equal(playback.playbackRate, 4);
    assert.equal(fake.createdSources[0].playbackRate.value, 4);
    assert.equal(playback.currentTime, 3);
    fake.currentTime = 4;
    assert.equal(playback.currentTime, 7);

    playback.setPlaybackRate(0);
    assert.equal(playback.playbackRate, 1);
    assert.equal(playback.currentTime, 7);
    fake.currentTime = 5;
    assert.equal(playback.currentTime, 8);

    playback.setPlaybackRate(Number.NaN);
    assert.equal(playback.playbackRate, 1);
    playback.stop();
});

test('MediaElementPlayback：AudioContext 路由 / 状态机 / 淡变停止', async () => {
    const { fake, context } = createFakeContext();
    fake.currentTime = 0;
    const destination = fake.destination as unknown as AudioNode;
    const element = new FakeAudioElement();
    element.duration = 12;

    const playback = new MediaElementPlayback(
        element as unknown as HTMLAudioElement,
        { volume: 0.8, loop: true, playbackRate: 1.5, offset: 2, fadeIn: 0.5 },
        undefined,
        context,
        destination
    );

    assert.equal(playback.state, 'playing');
    assert.equal(playback.loop, true);
    assert.equal(playback.volume, 0.8);
    assert.equal(playback.playbackRate, 1.5);
    assert.equal(playback.duration, 12);
    assert.equal(playback.currentTime, 2);
    assert.equal(element.volume, 1);
    assert.equal(element.loop, true);
    assert.equal(element.playbackRate, 1.5);
    assert.equal(element.playCalls, 1);
    assert.equal(fake.createdMediaSources.length, 1);
    const mediaSource = fake.createdMediaSources[0];
    assert.equal(mediaSource.mediaElement, element);
    assert.equal(fake.createdGains.length, 1);
    const gain = fake.createdGains[0];
    assert.ok(mediaSource.connections.includes(gain));
    assert.ok(gain.connections.includes(fake.destination));
    assert.equal(gain.gain.value, 0.8);
    assert.ok(gain.gain.scheduled.some(
        item => item.method === 'setValueAtTime' && item.time === 0 && item.value === 0
    ));
    assert.ok(gain.gain.scheduled.some(
        item => item.method === 'linearRampToValueAtTime' && item.time === 0.5 && item.value === 0.8
    ));

    element.currentTime = 4;
    playback.pause();
    assert.equal(playback.state, 'paused');
    assert.equal(element.paused, true);
    assert.equal(element.pauseCalls, 1);
    playback.pause();
    assert.equal(element.pauseCalls, 1);

    playback.seek(6);
    assert.equal(element.currentTime, 6);
    playback.setPlaybackRate(2);
    assert.equal(playback.playbackRate, 2);
    assert.equal(element.playbackRate, 2);

    fake.currentTime = 5;
    playback.setVolume(0.3, 0.25);
    assert.equal(playback.volume, 0.3);
    assert.equal(gain.gain.value, 0.3);
    assert.ok(gain.gain.scheduled.some(
        item => item.method === 'linearRampToValueAtTime' && item.value === 0.3 && item.time === 5.25
    ));

    playback.resume();
    assert.equal(playback.state, 'playing');
    assert.equal(element.playCalls, 2);

    element.currentTime = 8;
    playback.stop(0.01);
    assert.equal(gain.gain.value, 0);
    await new Promise(resolve => setTimeout(resolve, 30));
    assert.equal(playback.state, 'stopped');
    assert.equal(element.paused, true);
    assert.equal(playback.currentTime, 8);
    await playback.ended;
});

test('MediaElementPlayback：when 近似延迟可被 pause 取消，直接播放回退支持完整状态', async () => {
    const { fake, context } = createFakeContext();
    fake.currentTime = 0;
    const destination = fake.destination as unknown as AudioNode;
    const delayedElement = new FakeAudioElement();
    const delayed = new MediaElementPlayback(
        delayedElement as unknown as HTMLAudioElement,
        { when: 0.01 },
        undefined,
        context,
        destination
    );
    assert.equal(delayed.state, 'playing');
    assert.equal(delayedElement.playCalls, 0);
    delayed.pause();
    assert.equal(delayed.state, 'paused');
    await new Promise(resolve => setTimeout(resolve, 30));
    assert.equal(delayedElement.playCalls, 0);
    delayed.resume();
    assert.equal(delayedElement.playCalls, 1);
    delayed.stop();
    await delayed.ended;

    const element = new FakeAudioElement();
    element.duration = 5;
    let endedCount = 0;
    const playback = new MediaElementPlayback(
        element as unknown as HTMLAudioElement,
        { volume: 0.6, loop: false },
        () => { endedCount++; }
    );
    assert.equal(playback.state, 'playing');
    assert.equal(element.volume, 0.6);
    assert.equal(playback.duration, 5);
    playback.setVolume(0.2, 0.5);
    assert.equal(element.volume, 0.2);
    playback.setPlaybackRate(2);
    assert.equal(element.playbackRate, 2);
    playback.pause();
    assert.equal(playback.state, 'paused');
    playback.resume();
    assert.equal(playback.state, 'playing');
    playback.seek(3);
    assert.equal(element.currentTime, 3);
    element.currentTime = 4;
    element.triggerEnded();
    assert.equal(playback.state, 'stopped');
    assert.equal(playback.currentTime, 4);
    assert.equal(endedCount, 1);
    await playback.ended;
    playback.stop();
    assert.equal(endedCount, 1);
});

test('AudioAsset 流式播放每次 play 使用独立元素与独立输出节点', async () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        AudioSystem.instance.destroy();
        const proto = new FakeAudioElement();
        proto.src = 'http://sample.local/music.mp3';
        proto.duration = 20;
        const asset = AudioAssetImpl.fromElement(proto as unknown as HTMLAudioElement);

        const first = asset.play({ volume: 0.4 });
        const second = asset.play({ volume: 0.7, loop: true });

        assert.equal(proto.cloneCalls, 2);
        assert.equal(proto.playCalls, 0);
        assert.equal(contexts.length, 1);
        const mediaSources = contexts[0].createdMediaSources;
        assert.equal(mediaSources.length, 2);
        const element1 = mediaSources[0].mediaElement as FakeAudioElement;
        const element2 = mediaSources[1].mediaElement as FakeAudioElement;
        assert.notEqual(element1, element2);
        assert.equal(element1.playCalls, 1);
        assert.equal(element2.playCalls, 1);
        assert.equal(first.loop, false);
        assert.equal(second.loop, true);

        first.pause();
        assert.equal(first.state, 'paused');
        assert.equal(element1.paused, true);
        assert.equal(element2.paused, false);
        assert.equal(second.state, 'playing');

        second.stop();
        assert.equal(second.state, 'stopped');
        assert.equal(element2.paused, true);
        assert.equal(first.state, 'paused');
        first.stop();
        assert.equal(first.state, 'stopped');
        asset.destroy();
    } finally {
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
});

test('AudioAsset 流式播放无 AudioContext 时退回媒体元素直接播放', async () => {
    AudioSystem.instance.destroy();
    setAudioContextFactory(null);
    const g = globalThis as unknown as Record<string, unknown>;
    const prevAudioContext = g.AudioContext;
    const prevWebkitAudioContext = g.webkitAudioContext;
    g.AudioContext = undefined;
    g.webkitAudioContext = undefined;
    try {
        const proto = new FakeAudioElement();
        proto.src = 'http://sample.local/fallback.mp3';
        proto.duration = 8;
        const asset = AudioAssetImpl.fromElement(proto as unknown as HTMLAudioElement);
        const playback = asset.play({ volume: 0.5 });
        assert.equal(proto.cloneCalls, 1);
        assert.equal(proto.playCalls, 0);
        const cloned = proto.clones[0];
        assert.equal(cloned.volume, 0.5);
        assert.equal(cloned.playCalls, 1);
        assert.equal(playback.state, 'playing');
        playback.setVolume(0.2);
        assert.equal(cloned.volume, 0.2);
        playback.pause();
        assert.equal(playback.state, 'paused');
        assert.equal(cloned.paused, true);
        playback.seek(4);
        assert.equal(cloned.currentTime, 4);
        playback.resume();
        assert.equal(playback.state, 'playing');
        assert.equal(cloned.playCalls, 2);
        playback.stop();
        assert.equal(playback.state, 'stopped');
        await playback.ended;
        asset.destroy();
    } finally {
        g.AudioContext = prevAudioContext;
        g.webkitAudioContext = prevWebkitAudioContext;
        setAudioContextFactory(null);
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
        console.error(`audio-playback: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`audio-playback: ${tests.length} tests passed`);
})();
