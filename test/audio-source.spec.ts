/// <reference types="node" />
/**
 * 音频 Step 3：空间音频 / ECS 组件与音频系统测试。
 *
 * 覆盖世界矩阵 → listener / source 位姿提取、空间参数归一化、AudioListenerComponent、
 * AudioSourceComponent（2D/3D、Panner、播放状态转发、生命周期）与 AudioSourceSystem
 * （监听器优先级、实体级联、自动播放、无上下文不隐式创建）。
 */
import { strict as assert } from 'node:assert';
import { AudioSystem } from '../src/audio/audio-system';
import { setAudioContextFactory } from '../src/audio/audio-context-provider';
import {
    AudioListenerComponent,
    AudioSourceComponent,
    applyAudioListenerPose,
    applyAudioPannerConfig,
    applyAudioPannerPose,
    computeAudioListenerPose,
    computeAudioSpatialPose,
    createAudioSpatialPose,
    resolveAudioSpatialConfig,
} from '../src/audio';
import { AudioAssetImpl } from '../src/asset/assets/audio-asset';
import { COMPONENT_TYPE, SYSTEM_PRIORITY, SYSTEM_TYPE } from '../src/constant';
import { Entity } from '../src/core/entity';
import { AudioSourceSystem } from '../src/core/system/audio-source-system';
import { Algebra, Matrix44, Quaternion, UP, Vector3 } from '../src/math';
import {
    FakeAudioBuffer,
    FakeAudioContext,
    FakeAudioPannerNode,
    FakeGainNode,
    createFakeAudioContextFactory,
} from './helpers/fake-audio-context';

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

function close(actual: number, expected: number, message: string): void {
    assert.ok(
        Math.abs(actual - expected) < 1e-4,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
}

function makeBuffer(duration = 5): AudioBuffer {
    return new FakeAudioBuffer(2, Math.max(1, Math.round(duration * 100)), 100) as unknown as AudioBuffer;
}

function setWorldPose(entity: Entity, x: number, y: number, z: number, yaw = 0): void {
    entity.transformComponent.position = new Vector3(x, y, z);
    if (yaw !== 0) {
        entity.transformComponent.rotation = Algebra.AxisAngleToQuat(UP, yaw, new Quaternion());
    }
    entity.transformComponent.updateWorldMatrix();
}

test('空间辅助：世界位姿提取、参数归一化与 listener / panner 写入', () => {
    const matrix = new Matrix44();
    matrix.setColumn(0, 1, 0, 0, 0);
    matrix.setColumn(1, 0, 1, 0, 0);
    matrix.setColumn(2, 0, 0, 1, 0);
    matrix.setColumn(3, 10, 20, 30, 1);
    const pose = computeAudioListenerPose(matrix);
    close(pose.position.x, 10, 'position.x');
    close(pose.position.y, 20, 'position.y');
    close(pose.position.z, 30, 'position.z');
    close(pose.forward.x, 0, 'forward.x');
    close(pose.forward.y, 0, 'forward.y');
    close(pose.forward.z, -1, 'forward.z');
    close(pose.up.x, 0, 'up.x');
    close(pose.up.y, 1, 'up.y');
    close(pose.up.z, 0, 'up.z');

    const rotated = new Matrix44();
    rotated.setColumn(0, 0, 0, -1, 0);
    rotated.setColumn(1, 0, 1, 0, 0);
    rotated.setColumn(2, 1, 0, 0, 0);
    rotated.setColumn(3, 5, 6, 7, 1);
    const rotatedPose = computeAudioSpatialPose(rotated);
    close(rotatedPose.position.x, 5, 'rot position.x');
    close(rotatedPose.forward.x, -1, 'rot forward.x');
    close(rotatedPose.forward.y, 0, 'rot forward.y');
    close(rotatedPose.forward.z, 0, 'rot forward.z');
    close(rotatedPose.up.y, 1, 'rot up.y');

    const degenerate = new Matrix44();
    degenerate.elements.fill(0);
    degenerate.elements[12] = 1;
    const degeneratePose = computeAudioSpatialPose(degenerate);
    close(degeneratePose.position.x, 1, 'deg position.x');
    close(degeneratePose.forward.z, -1, 'deg forward.z');
    close(degeneratePose.up.y, 1, 'deg up.y');

    const defaults = resolveAudioSpatialConfig();
    assert.deepEqual(defaults, {
        mode: '2d',
        panningModel: 'equalpower',
        distanceModel: 'inverse',
        refDistance: 1,
        maxDistance: 10000,
        rolloffFactor: 1,
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
    });
    const custom = resolveAudioSpatialConfig({
        mode: '3d',
        panningModel: 'HRTF',
        distanceModel: 'linear',
        refDistance: 2,
        maxDistance: 50,
        rolloffFactor: 0.5,
        coneInnerAngle: 60,
        coneOuterAngle: 120,
        coneOuterGain: 0.25,
    });
    assert.deepEqual(custom, {
        mode: '3d',
        panningModel: 'HRTF',
        distanceModel: 'linear',
        refDistance: 2,
        maxDistance: 50,
        rolloffFactor: 0.5,
        coneInnerAngle: 60,
        coneOuterAngle: 120,
        coneOuterGain: 0.25,
    });
    const invalid = resolveAudioSpatialConfig({
        mode: 'bad' as never,
        panningModel: 'bad' as never,
        distanceModel: 'bad' as never,
        refDistance: Number.NaN,
        maxDistance: 0,
        rolloffFactor: -2,
        coneInnerAngle: -5,
        coneOuterAngle: Number.NaN,
        coneOuterGain: 2,
    });
    assert.deepEqual(invalid, {
        mode: '2d',
        panningModel: 'equalpower',
        distanceModel: 'inverse',
        refDistance: 1,
        maxDistance: 10000,
        rolloffFactor: 0,
        coneInnerAngle: 0,
        coneOuterAngle: 360,
        coneOuterGain: 1,
    });
    assert.equal(resolveAudioSpatialConfig({ refDistance: -1 }).refDistance, 0);

    const fake = new FakeAudioContext();
    const listenerPose = createAudioSpatialPose();
    listenerPose.position.x = 1;
    listenerPose.position.y = 2;
    listenerPose.position.z = 3;
    listenerPose.forward.x = 0;
    listenerPose.forward.y = 0;
    listenerPose.forward.z = -1;
    listenerPose.up.x = 0;
    listenerPose.up.y = 1;
    listenerPose.up.z = 0;
    applyAudioListenerPose(fake.listener as unknown as AudioListener, listenerPose);
    close(fake.listener.positionX.value, 1, 'listener x');
    close(fake.listener.positionY.value, 2, 'listener y');
    close(fake.listener.positionZ.value, 3, 'listener z');
    close(fake.listener.forwardZ.value, -1, 'listener forward z');
    close(fake.listener.upY.value, 1, 'listener up y');

    const calls: Array<{ type: string; values: number[] }> = [];
    const legacyListener = {
        setPosition(x: number, y: number, z: number) {
            calls.push({ type: 'position', values: [x, y, z] });
        },
        setOrientation(
            fx: number, fy: number, fz: number,
            ux: number, uy: number, uz: number
        ) {
            calls.push({ type: 'orientation', values: [fx, fy, fz, ux, uy, uz] });
        },
    } as unknown as AudioListener;
    applyAudioListenerPose(legacyListener, listenerPose);
    assert.deepEqual(calls[0], { type: 'position', values: [1, 2, 3] });
    assert.deepEqual(calls[1], { type: 'orientation', values: [0, 0, -1, 0, 1, 0] });

    const panner = new FakeAudioPannerNode();
    applyAudioPannerConfig(panner as unknown as PannerNode, custom);
    assert.equal(panner.panningModel, 'HRTF');
    assert.equal(panner.distanceModel, 'linear');
    assert.equal(panner.refDistance, 2);
    assert.equal(panner.maxDistance, 50);
    assert.equal(panner.rolloffFactor, 0.5);
    assert.equal(panner.coneInnerAngle, 60);
    assert.equal(panner.coneOuterAngle, 120);
    assert.equal(panner.coneOuterGain, 0.25);
    applyAudioPannerPose(panner as unknown as PannerNode, listenerPose);
    close(panner.positionX.value, 1, 'panner x');
    close(panner.positionY.value, 2, 'panner y');
    close(panner.positionZ.value, 3, 'panner z');
    close(panner.orientationZ.value, -1, 'panner orientation z');
});

test('AudioListenerComponent / AudioSourceComponent 默认值与配置归一化', () => {
    const listener = new AudioListenerComponent();
    assert.equal(listener.type, COMPONENT_TYPE.AUDIO_LISTENER);
    assert.equal(listener.priority, 0);
    listener.priority = 5;
    assert.equal(listener.priority, 5);
    listener.priority = Number.NaN;
    assert.equal(listener.priority, 5);

    const listenerEntity = new Entity('listener');
    listenerEntity.addComponent(listener);
    const defaultPose = listener.getWorldPose();
    close(defaultPose.position.x, 0, 'listener default x');
    close(defaultPose.forward.z, -1, 'listener default forward z');
    close(defaultPose.up.y, 1, 'listener default up y');

    const detachedListener = new AudioListenerComponent();
    const detachedPose = detachedListener.getWorldPose();
    close(detachedPose.position.x, 0, 'detached x');
    close(detachedPose.forward.z, -1, 'detached forward z');

    const source = new AudioSourceComponent();
    assert.equal(source.type, COMPONENT_TYPE.AUDIO_SOURCE);
    assert.equal(source.asset, null);
    assert.equal(source.volume, 1);
    assert.equal(source.loop, false);
    assert.equal(source.playbackRate, 1);
    assert.equal(source.offset, 0);
    assert.equal(source.autoplay, false);
    assert.equal(source.bus, 'master');
    assert.equal(source.priority, 0);
    assert.equal(source.spatialMode, '2d');
    assert.equal(source.panningModel, 'equalpower');
    assert.equal(source.distanceModel, 'inverse');
    assert.equal(source.refDistance, 1);
    assert.equal(source.maxDistance, 10000);
    assert.equal(source.rolloffFactor, 1);
    assert.equal(source.coneInnerAngle, 360);
    assert.equal(source.coneOuterAngle, 360);
    assert.equal(source.coneOuterGain, 0);
    assert.equal(source.playback, null);
    assert.equal(source.isPlaying, false);
    assert.equal(source.currentTime, 0);
    assert.equal(source.panner, null);

    const custom = new AudioSourceComponent({
        volume: 3,
        loop: true,
        playbackRate: 0,
        offset: -2,
        autoplay: true,
        bus: '  sfx ',
        priority: 7,
        spatial: {
            mode: '3d',
            panningModel: 'HRTF',
            distanceModel: 'linear',
            refDistance: 2,
            maxDistance: 30,
            rolloffFactor: 0.5,
            coneInnerAngle: 45,
            coneOuterAngle: 90,
            coneOuterGain: 0.2,
        },
    });
    assert.equal(custom.volume, 1);
    assert.equal(custom.loop, true);
    assert.equal(custom.playbackRate, 1);
    assert.equal(custom.offset, 0);
    assert.equal(custom.autoplay, true);
    assert.equal(custom.bus, 'sfx');
    assert.equal(custom.priority, 7);
    assert.equal(custom.spatialMode, '3d');
    assert.equal(custom.panningModel, 'HRTF');
    assert.equal(custom.distanceModel, 'linear');
    assert.equal(custom.refDistance, 2);
    assert.equal(custom.maxDistance, 30);
    assert.equal(custom.rolloffFactor, 0.5);
    assert.equal(custom.coneInnerAngle, 45);
    assert.equal(custom.coneOuterAngle, 90);
    assert.equal(custom.coneOuterGain, 0.2);

    custom.volume = -1;
    assert.equal(custom.volume, 0);
    custom.playbackRate = 2;
    assert.equal(custom.playbackRate, 2);
    custom.playbackRate = Number.NaN;
    assert.equal(custom.playbackRate, 2);
    custom.offset = -1;
    assert.equal(custom.offset, 0);
    custom.priority = 12;
    assert.equal(custom.priority, 12);
    custom.priority = Number.NaN;
    assert.equal(custom.priority, 12);
    custom.refDistance = -5;
    assert.equal(custom.refDistance, 0);
    custom.maxDistance = 0;
    assert.equal(custom.maxDistance, 30);
    custom.rolloffFactor = Number.NaN;
    assert.equal(custom.rolloffFactor, 0.5);
    custom.coneInnerAngle = -1;
    assert.equal(custom.coneInnerAngle, 0);
    custom.coneOuterGain = 2;
    assert.equal(custom.coneOuterGain, 1);
    custom.bus = '';
    assert.equal(custom.bus, 'master');
});

test('AudioSourceComponent 3D 播放：Panner 配置 / 位姿同步 / 状态转发 / 销毁', async () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        AudioSystem.instance.destroy();
        const asset = AudioAssetImpl.fromBuffer(makeBuffer(5));
        asset.retain();
        const source = new AudioSourceComponent({
            asset,
            volume: 0.5,
            loop: true,
            playbackRate: 1.5,
            offset: 1,
            bus: 'sfx',
            spatial: {
                mode: '3d',
                panningModel: 'HRTF',
                distanceModel: 'linear',
                refDistance: 2,
                maxDistance: 20,
                rolloffFactor: 0.5,
                coneInnerAngle: 45,
                coneOuterAngle: 90,
                coneOuterGain: 0.1,
            },
        });
        const entity = new Entity('emitter');
        setWorldPose(entity, 1, 2, 3, Math.PI / 2);
        entity.addComponent(source);

        const playback = source.play();
        assert.ok(playback);
        assert.equal(source.playback, playback);
        assert.equal(source.isPlaying, true);
        assert.equal(contexts.length, 1);
        const fake = contexts[0];
        assert.equal(fake.createdPanners.length, 1);
        const panner = fake.createdPanners[0];
        assert.equal(panner.panningModel, 'HRTF');
        assert.equal(panner.distanceModel, 'linear');
        assert.equal(panner.refDistance, 2);
        assert.equal(panner.maxDistance, 20);
        assert.equal(panner.rolloffFactor, 0.5);
        assert.equal(panner.coneInnerAngle, 45);
        assert.equal(panner.coneOuterAngle, 90);
        assert.equal(panner.coneOuterGain, 0.1);
        const sfxBus = AudioSystem.instance.getBus('sfx');
        const masterBus = AudioSystem.instance.getBus('master');
        const sfxGain = sfxBus.gainNode as unknown as FakeGainNode;
        const masterGain = masterBus.gainNode as unknown as FakeGainNode;
        assert.ok(panner.connections.includes(sfxGain));
        assert.ok(sfxGain.connections.includes(masterGain));
        close(panner.positionX.value, 1, 'panner x');
        close(panner.positionY.value, 2, 'panner y');
        close(panner.positionZ.value, 3, 'panner z');
        close(panner.orientationX.value, -1, 'panner orientation x');
        close(panner.orientationY.value, 0, 'panner orientation y');
        close(panner.orientationZ.value, 0, 'panner orientation z');

        const playbackGain = fake.createdGains[2];
        assert.ok(playbackGain.connections.includes(panner));
        assert.equal(playbackGain.gain.value, 0.5);
        assert.equal(fake.createdSources[0].loop, true);
        assert.equal(fake.createdSources[0].playbackRate.value, 1.5);

        source.setVolume(0.25, 0.5);
        assert.equal(playbackGain.gain.value, 0.25);
        source.playbackRate = 2;
        assert.equal(playback.playbackRate, 2);
        source.refDistance = 4;
        assert.equal(panner.refDistance, 4);
        source.coneOuterGain = 2;
        assert.equal(panner.coneOuterGain, 1);

        setWorldPose(entity, 4, 5, 6, Math.PI / 2);
        source.updateSpatial();
        close(panner.positionX.value, 4, 'moved panner x');
        close(panner.positionY.value, 5, 'moved panner y');
        close(panner.positionZ.value, 6, 'moved panner z');

        source.pause();
        assert.equal(playback.state, 'paused');
        source.seek(2);
        assert.equal(playback.currentTime, 2);
        source.resume();
        assert.equal(playback.state, 'playing');

        source.stop();
        assert.equal(playback.state, 'stopped');
        assert.equal(source.playback, null);
        assert.equal(source.isPlaying, false);
        assert.equal(panner.disconnected, true);
        await playback.ended;

        const source2 = new AudioSourceComponent({ asset, spatial: { mode: '2d' }, bus: 'sfx' });
        const entity2 = new Entity('emitter2');
        entity2.addComponent(source2);
        const playback2 = source2.play();
        assert.ok(playback2);
        assert.equal(source2.panner, null);
        assert.equal(fake.createdPanners.length, 1);
        const gain2 = fake.createdGains[3];
        assert.ok(gain2.connections.includes(sfxGain));
        playback2.stop();

        const source3 = new AudioSourceComponent({ asset, spatial: { mode: '3d' } });
        const entity3 = new Entity('emitter3');
        entity3.addComponent(source3);
        const playback3 = source3.play();
        assert.ok(playback3);
        const panner3 = fake.createdPanners[1];
        source3.destroy();
        assert.equal(playback3.state, 'stopped');
        assert.equal(panner3.disconnected, true);
        assert.equal(source3.asset, null);
        asset.destroy();
    } finally {
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
});

test('AudioSourceComponent 生命周期：替换资产 / 从实体移除会停止播放', async () => {
    const { factory } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        AudioSystem.instance.destroy();
        const asset1 = AudioAssetImpl.fromBuffer(makeBuffer(2));
        const asset2 = AudioAssetImpl.fromBuffer(makeBuffer(2));
        const source = new AudioSourceComponent({ asset: asset1 });
        const entity = new Entity('emitter');
        entity.addComponent(source);
        const first = source.play();
        assert.ok(first);
        source.asset = asset2;
        assert.equal(first.state, 'stopped');
        const second = source.play();
        assert.ok(second);
        entity.removeComponent(COMPONENT_TYPE.AUDIO_SOURCE);
        assert.equal(second.state, 'stopped');
        assert.equal(source.playback, null);
        assert.equal(source.entity, null);
        asset1.destroy();
        asset2.destroy();
    } finally {
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
});

test('AudioSourceSystem：监听器优先级 / 相机位姿 / 实体级联停止 / 自动播放', async () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        AudioSystem.instance.destroy();
        const system = new AudioSourceSystem();
        assert.equal(system.type, SYSTEM_TYPE.AUDIO);
        assert.equal(system.priority, SYSTEM_PRIORITY.AUDIO);
        assert.equal(system.activeListener, null);

        const root = new Entity('root');
        const camera = new Entity('camera');
        setWorldPose(camera, 10, 5, 20, Math.PI / 2);
        const listenerLow = new AudioListenerComponent({ priority: 1 });
        camera.addComponent(listenerLow);
        root.add(camera);

        const highEntity = new Entity('listener-high');
        setWorldPose(highEntity, -3, 2, 7);
        const listenerHigh = new AudioListenerComponent({ priority: 5 });
        highEntity.addComponent(listenerHigh);
        root.add(highEntity);

        const asset = AudioAssetImpl.fromBuffer(makeBuffer(3));
        asset.retain();
        const source = new AudioSourceComponent({
            asset,
            autoplay: true,
            spatial: { mode: '3d' },
        });
        const emitter = new Entity('emitter');
        setWorldPose(emitter, 1, 2, 3);
        emitter.addComponent(source);
        root.add(emitter);

        system.update(0.016, [root]);
        assert.equal(system.activeListener, listenerHigh);
        assert.equal(contexts.length, 1);
        const fake = contexts[0];
        assert.equal(source.isPlaying, true);
        close(fake.listener.positionX.value, -3, 'listener x');
        close(fake.listener.positionY.value, 2, 'listener y');
        close(fake.listener.positionZ.value, 7, 'listener z');
        close(fake.listener.forwardX.value, 0, 'listener forward x');
        close(fake.listener.forwardZ.value, -1, 'listener forward z');
        close(fake.listener.upY.value, 1, 'listener up y');

        setWorldPose(highEntity, 8, 9, 10);
        system.update(0.016, [root]);
        close(fake.listener.positionX.value, 8, 'moved listener x');

        listenerHigh.enabled = false;
        system.update(0.016, [root]);
        assert.equal(system.activeListener, listenerLow);
        close(fake.listener.positionX.value, 10, 'fallback listener x');
        close(fake.listener.positionY.value, 5, 'fallback listener y');
        close(fake.listener.positionZ.value, 20, 'fallback listener z');
        close(fake.listener.forwardX.value, -1, 'fallback listener forward x');
        close(fake.listener.forwardZ.value, 0, 'fallback listener forward z');

        emitter.enabled = false;
        system.update(0.016, [root]);
        assert.equal(source.isPlaying, false);
        assert.equal(source.playback, null);
        emitter.enabled = true;
        system.update(0.016, [root]);
        assert.equal(source.isPlaying, false, '自动播放只消费一次');

        source.play();
        assert.equal(source.isPlaying, true);
        source.enabled = false;
        system.update(0.016, [root]);
        assert.equal(source.isPlaying, false);
        source.enabled = true;

        source.play();
        assert.equal(source.isPlaying, true);
        root.enabled = false;
        system.update(0.016, [root]);
        assert.equal(source.isPlaying, false);
        root.enabled = true;

        system.destroy();
        assert.equal(system.activeListener, null);
        asset.destroy();
    } finally {
        setAudioContextFactory(null);
        AudioSystem.instance.destroy();
    }
});

test('AudioSourceSystem 无 AudioContext 时不隐式创建上下文', () => {
    const { factory, contexts } = createFakeAudioContextFactory();
    setAudioContextFactory(factory);
    try {
        AudioSystem.instance.destroy();
        const system = new AudioSourceSystem();
        const root = new Entity('root');
        const listenerEntity = new Entity('listener');
        setWorldPose(listenerEntity, 1, 2, 3);
        listenerEntity.addComponent(new AudioListenerComponent());
        root.add(listenerEntity);
        system.update(0.016, [root]);
        assert.equal(AudioSystem.instance.hasContext, false);
        assert.equal(contexts.length, 0);
        assert.notEqual(system.activeListener, null);
        system.destroy();
    } finally {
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
        console.error(`audio-source: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`audio-source: ${tests.length} tests passed`);
})();
