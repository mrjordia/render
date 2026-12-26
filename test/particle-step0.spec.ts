/// <reference types="node" />
/**
 * 粒子系统 Step 0：共享纯函数 / 配置契约 / CPU 发射器行为 / 后端能力与 GPU 参数布局测试。
 *
 * 覆盖：
 * - `particle-math` 随机、方向基、形状采样、锥形采样与随机单位向量；
 * - `resolveParticleEmitterConfig` 默认值、非法值回退与深拷贝；
 * - CPU `ParticleEmitter` 的确定性、burst / overflow / 生命周期 / duration、预模拟、
 *   timeScale / manualStep、图集帧区间与 fps、FIXED/ADAPTIVE/WORLD 包围体、活跃快照；
 * - 网格粒子 `ParticleMeshEmitter` 的对齐速度姿态、快照与能力告警；
 * - 后端能力矩阵、不支持配置告警、GPU uniform 参数打包布局；
 * - emitter 不再直接写 `PARTICLE_OVERFLOW` 统计（由组件统一累计，避免重复计数）。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

// ts-node 运行时不经过 webpack 的 .wgsl raw loader，需要先安装最小 require hook，
// 并在加载渲染模块前补齐 WebGPU 全局枚举（仅用于 CPU 测试 / 伪造设备）。
const requireExtensions = require.extensions as unknown as Record<
    string,
    (module: { exports: unknown }, filename: string) => void
>;
requireExtensions['.wgsl'] = (module, filename) => {
    module.exports = readFileSync(filename, 'utf8');
};

const globalAnyInit = globalThis as unknown as Record<string, unknown>;
globalAnyInit.GPUBufferUsage = {
    MAP_READ: 1,
    MAP_WRITE: 2,
    COPY_SRC: 4,
    COPY_DST: 8,
    INDEX: 16,
    VERTEX: 32,
    UNIFORM: 64,
    STORAGE: 128,
    INDIRECT: 256,
    QUERY_RESOLVE: 512,
};
globalAnyInit.GPUShaderStage = { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
globalAnyInit.GPUTextureUsage = {
    COPY_SRC: 1,
    COPY_DST: 2,
    TEXTURE_BINDING: 4,
    STORAGE_BINDING: 8,
    RENDER_ATTACHMENT: 16,
};

const {
    createParticleRandom,
    evaluateParticleCurve,
    getParticleBackendCapabilities,
    PARTICLE_BACKEND,
    PARTICLE_BOUNDS_MODE,
    PARTICLE_CURVE,
    PARTICLE_EMITTER_SHAPE,
    PARTICLE_FLOAT_OFFSET,
    PARTICLE_GPU_UNIFORM_FLOATS,
    PARTICLE_INSTANCE_FLOATS,
    PARTICLE_MESH_ROTATION_MODE,
    PARTICLE_SIMULATION_SPACE,
    PARTICLE_STATS_TYPE,
    ParticleEmitter,
    ParticleEmitterComponent,
    ParticleBuffer,
    ParticleGpuEmitterComponent,
    ParticleMeshEmitter,
    prepareParticleDirectionBasis,
    randomParticleRange,
    randomParticleUnitVector,
    resolveParticleEmitterConfig,
    sampleParticleConeDirection,
    sampleParticleShapePosition,
    warnUnsupportedParticleConfig,
    writeParticleGpuParams,
} = require('../src/particle') as typeof import('../src/particle');
const { InstanceBuffer } = require('../src/geometry/instance-buffer') as typeof import('../src/geometry/instance-buffer');
const { Matrix44 } = require('../src/math/matrix44') as typeof import('../src/math/matrix44');
const { Color4 } = require('../src/math/color4') as typeof import('../src/math/color4');
const { Vector3 } = require('../src/math/vector3') as typeof import('../src/math/vector3');
const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { Stats } = require('../src/util/stats') as typeof import('../src/util/stats');

type ParticleEmitterInstance = InstanceType<typeof ParticleEmitter>;
type ParticleMeshEmitterInstance = InstanceType<typeof ParticleMeshEmitter>;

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

function closeArray(
    actual: ArrayLike<number>,
    expected: readonly number[],
    message: string,
    epsilon = 1e-5
): void {
    assert.equal(actual.length, expected.length, `${message}：长度不匹配`);
    for (let i = 0; i < expected.length; i++) {
        close(actual[i], expected[i], `${message}[${i}]`, epsilon);
    }
}

function createEmitter(
    config: Parameters<typeof resolveParticleEmitterConfig>[0] = {},
    capacity = 64
): ParticleEmitterInstance {
    return new ParticleEmitter(new ParticleBuffer({ capacity, name: 'particle-test' }), config);
}

function captureWarnings(run: () => void): string[] {
    const original = console.warn;
    const messages: string[] = [];
    console.warn = (...args: unknown[]) => {
        messages.push(args.map(item => String(item)).join(' '));
    };
    try {
        run();
    } finally {
        console.warn = original;
    }
    return messages;
}

function withFakeGPUDevice(run: () => void): void {
    const globalAny = globalThis as unknown as Record<string, unknown>;
    const hadBufferUsage = 'GPUBufferUsage' in globalAny;
    const previousBufferUsage = globalAny.GPUBufferUsage;
    if (!hadBufferUsage) {
        globalAny.GPUBufferUsage = {
            MAP_READ: 1,
            MAP_WRITE: 2,
            COPY_SRC: 4,
            COPY_DST: 8,
            INDEX: 16,
            VERTEX: 32,
            UNIFORM: 64,
            STORAGE: 128,
            INDIRECT: 256,
            QUERY_RESOLVE: 512,
        };
    }
    const createBuffer = (desc: { size: number }) => ({
        size: desc.size,
        destroy(): void { },
        getMappedRange(): ArrayBuffer {
            return new ArrayBuffer(0);
        },
        mapAsync(): Promise<void> {
            return Promise.resolve();
        },
        unmap(): void { },
    });
    const device = {
        createBuffer,
        queue: {
            writeBuffer(): void { },
        },
    } as unknown as GPUDevice;
    setGPUDeviceProvider(() => device);
    try {
        run();
    } finally {
        setGPUDeviceProvider(null);
        if (hadBufferUsage) {
            globalAny.GPUBufferUsage = previousBufferUsage;
        } else {
            delete globalAny.GPUBufferUsage;
        }
    }
}

test('particle-math：确定性随机、方向基、形状与锥形采样', () => {
    const a = createParticleRandom(123);
    const b = createParticleRandom(123);
    for (let i = 0; i < 16; i++) {
        const va = a();
        const vb = b();
        assert.equal(va, vb);
        assert.ok(va >= 0 && va <= 1);
    }
    const zero = createParticleRandom(0);
    const one = createParticleRandom(1);
    assert.equal(zero(), one(), 'seed 0 按 1 处理，与 seed 1 序列一致');

    const rangeRandom = createParticleRandom(7);
    assert.equal(randomParticleRange(rangeRandom, 5, 5), 5);
    const expectedNext = createParticleRandom(7)();
    assert.equal(rangeRandom(), expectedNext, '非法区间不消耗随机数');
    assert.equal(randomParticleRange(createParticleRandom(7), 2, 5) >= 2, true);

    const direction = new Vector3(0, 1, 0);
    const right = new Vector3();
    const up = new Vector3();
    prepareParticleDirectionBasis(direction, right, up);
    close(right.x, 0, 'basis right.x');
    close(right.y, 0, 'basis right.y');
    close(right.z, -1, 'basis right.z');
    close(up.x, 1, 'basis up.x');
    close(up.y, 0, 'basis up.y');
    close(up.z, 0, 'basis up.z');
    close(VectorDot(direction, right), 0, '正交 basis dir·right');
    close(VectorDot(direction, up), 0, '正交 basis dir·up');
    close(VectorDot(right, up), 0, '正交 basis right·up');

    const out = new Vector3();
    const shapeRandom = createParticleRandom(11);
    sampleParticleShapePosition(PARTICLE_EMITTER_SHAPE.POINT, 2, new Vector3(2, 4, 6), shapeRandom, out);
    assert.deepEqual([out.x, out.y, out.z], [0, 0, 0]);
    const sphereRandom = createParticleRandom(11);
    for (let i = 0; i < 128; i++) {
        sampleParticleShapePosition(
            PARTICLE_EMITTER_SHAPE.SPHERE,
            2,
            new Vector3(2, 4, 6),
            sphereRandom,
            out
        );
        assert.ok(Math.hypot(out.x, out.y, out.z) <= 2 + 1e-5);
    }
    const boxRandom = createParticleRandom(11);
    for (let i = 0; i < 128; i++) {
        sampleParticleShapePosition(
            PARTICLE_EMITTER_SHAPE.BOX,
            2,
            new Vector3(2, 4, 6),
            boxRandom,
            out
        );
        assert.ok(Math.abs(out.x) <= 1 + 1e-6);
        assert.ok(Math.abs(out.y) <= 2 + 1e-6);
        assert.ok(Math.abs(out.z) <= 3 + 1e-6);
    }

    const coneRandom = createParticleRandom(21);
    const coneDir = new Vector3();
    const spread = 0.4;
    const cosSpread = Math.cos(spread);
    for (let i = 0; i < 128; i++) {
        sampleParticleConeDirection(direction, right, up, spread, coneRandom, coneDir);
        close(Math.hypot(coneDir.x, coneDir.y, coneDir.z), 1, '锥形方向单位长度');
        assert.ok(VectorDot(direction, coneDir) >= cosSpread - 1e-5);
    }
    const noSpreadRandom = createParticleRandom(21);
    sampleParticleConeDirection(direction, right, up, 0, noSpreadRandom, coneDir);
    assert.deepEqual([coneDir.x, coneDir.y, coneDir.z], [0, 1, 0]);
    assert.equal(noSpreadRandom(), createParticleRandom(21)(), 'spread<=0 不消耗随机数');

    const unitRandom = createParticleRandom(31);
    for (let i = 0; i < 64; i++) {
        randomParticleUnitVector(unitRandom, out);
        close(Math.hypot(out.x, out.y, out.z), 1, '随机单位向量长度');
    }
});

function VectorDot(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }): number {
    return a.x * b.x + a.y * b.y + a.z * b.z;
}

test('配置契约：resolveParticleEmitterConfig 默认值、非法值回退与深拷贝', () => {
    const defaults = resolveParticleEmitterConfig();
    assert.equal(defaults.name, 'ParticleEmitter');
    assert.equal(defaults.seed, 1);
    assert.equal(defaults.emissionRate, 20);
    assert.equal(defaults.capacity, 512);
    assert.equal(defaults.maxParticles, 10000);
    assert.equal(defaults.shape, PARTICLE_EMITTER_SHAPE.POINT);
    assert.equal(defaults.shapeInnerRadius, 0);
    assert.equal(defaults.shapeHeight, 1);
    assert.equal(defaults.colorStops, null);
    assert.equal(defaults.simulationSpace, PARTICLE_SIMULATION_SPACE.LOCAL);
    assert.equal(defaults.boundsMode, PARTICLE_BOUNDS_MODE.FIXED);
    assert.equal(defaults.looping, true);
    assert.equal(defaults.duration, Infinity);
    assert.equal(defaults.atlas, null);

    const direction = new Vector3(0, 2, 0);
    const shapeSize = new Vector3(2, 3, 4);
    const gravity = new Vector3(0, -5, 0);
    const startColor = new Color4(0.1, 0.2, 0.3, 0.4);
    const resolved = resolveParticleEmitterConfig({
        direction,
        shapeSize,
        gravity,
        startColor,
        capacity: 0,
        maxParticles: 10,
        emissionRate: -1,
        seed: -1,
        atlas: {
            columns: 0,
            rows: 0,
            frameStart: -1,
            frameEnd: 99,
            randomStartFrame: false,
            fps: -2,
        },
    });
    assert.equal(resolved.capacity, 1);
    assert.equal(resolved.maxParticles, 10);
    assert.equal(resolved.emissionRate, 0);
    assert.equal(resolved.seed, (-1 >>> 0));
    close(Math.hypot(resolved.direction.x, resolved.direction.y, resolved.direction.z), 1, 'direction 归一化');
    assert.deepEqual([resolved.shapeSize.x, resolved.shapeSize.y, resolved.shapeSize.z], [2, 3, 4]);
    assert.deepEqual([resolved.gravity.x, resolved.gravity.y, resolved.gravity.z], [0, -5, 0]);
    assert.deepEqual(resolved.atlas, {
        columns: 1,
        rows: 1,
        frameStart: 0,
        frameEnd: 0,
        randomStartFrame: false,
        fps: 0,
    });
    direction.y = 99;
    shapeSize.x = 99;
    gravity.y = 99;
    startColor.r = 0.9;
    close(resolved.direction.y, 1, '方向深拷贝');
    close(resolved.shapeSize.x, 2, 'shapeSize 深拷贝');
    close(resolved.gravity.y, -5, 'gravity 深拷贝');
    close(resolved.startColor.r, 0.1, 'color 深拷贝');

    const atlas = resolveParticleEmitterConfig({
        atlas: {
            columns: 2,
            rows: 4,
            frameStart: 3,
            frameEnd: 1,
            randomStartFrame: false,
            fps: 0,
        },
    }).atlas!;
    assert.equal(atlas.frameStart, 3);
    assert.equal(atlas.frameEnd, 3, 'frameEnd 低于 frameStart 时回退到 frameStart');
});

test('配置契约：evaluateParticleCurve 边界与三种曲线', () => {
    assert.equal(evaluateParticleCurve(PARTICLE_CURVE.LINEAR, -1), 0);
    assert.equal(evaluateParticleCurve(PARTICLE_CURVE.LINEAR, 0), 0);
    close(evaluateParticleCurve(PARTICLE_CURVE.LINEAR, 0.5), 0.5, '线性中点');
    assert.equal(evaluateParticleCurve(PARTICLE_CURVE.LINEAR, 2), 1);
    close(evaluateParticleCurve(PARTICLE_CURVE.EASE_IN, 0.5), 0.25, 'ease-in 中点');
    close(evaluateParticleCurve(PARTICLE_CURVE.EASE_OUT, 0.5), 0.75, 'ease-out 中点');
    assert.equal(evaluateParticleCurve(PARTICLE_CURVE.EASE_OUT, 1), 1);
});

test('ParticleEmitter：同种子确定性、burst / maxParticles overflow 与生命结束', () => {
    const config = {
        seed: 42,
        autoPlay: true,
        emissionRate: 30,
        speedMin: 1,
        speedMax: 2,
        lifetimeMin: 0.5,
        lifetimeMax: 1,
        gravity: new Vector3(0, -2, 0),
        shape: PARTICLE_EMITTER_SHAPE.SPHERE,
        shapeRadius: 0.5,
        spread: 0.4,
        fixedStep: 0.01,
        maxSubSteps: 50,
        maxDelta: 0.2,
    };
    const a = createEmitter(config, 64);
    const b = createEmitter(config, 64);
    a.update(0.1);
    b.update(0.1);
    const da = a.sampleLiveParticles();
    const db = b.sampleLiveParticles();
    assert.ok(da.count > 0);
    assert.deepEqual(Array.from(da.positions), Array.from(db.positions));
    assert.deepEqual(Array.from(da.velocities), Array.from(db.velocities));
    assert.deepEqual(Array.from(da.ages), Array.from(db.ages));
    const c = createEmitter({ ...config, seed: 43 }, 64);
    c.update(0.1);
    assert.notDeepEqual(Array.from(da.positions), Array.from(c.sampleLiveParticles().positions));

    const burst = createEmitter({
        autoPlay: false,
        capacity: 8,
        maxParticles: 3,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 5,
        lifetimeMax: 5,
        fixedStep: 0,
    }, 8);
    burst.burst(5);
    assert.equal(burst.aliveCount, 3);
    assert.equal(burst.lastSpawned, 3);
    assert.equal(burst.lastOverflow, 2);
    assert.equal(burst.buffer.count, 3);

    const dying = createEmitter({
        autoPlay: false,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 1,
        lifetimeMax: 1,
        fixedStep: 0,
        maxDelta: 10,
        speedMin: 0,
        speedMax: 0,
    }, 4);
    dying.burst(1);
    dying.manualStep(0.5);
    assert.equal(dying.aliveCount, 1);
    close(dying.sampleLiveParticles().ages[0], 0.5, '手动推进 age');
    dying.manualStep(0.6);
    assert.equal(dying.aliveCount, 0);
    assert.equal(dying.lastRemoved, 1);
});

test('ParticleEmitter：duration / looping、预模拟、timeScale 与 manualStep', () => {
    const limited = createEmitter({
        autoPlay: true,
        duration: 0.2,
        looping: false,
        emissionRate: 10,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 1,
        lifetimeMax: 1,
        fixedStep: 0.05,
        maxSubSteps: 10,
        maxDelta: 1,
    }, 32);
    limited.update(0.2);
    const spawned = limited.aliveCount;
    assert.ok(limited.time >= 0.2 - 1e-6);
    assert.ok(spawned > 0);
    limited.update(0.1);
    assert.equal(limited.lastSpawned, 0, '有限 duration 结束后不再发射');
    assert.equal(limited.aliveCount, spawned);

    const prewarmed = createEmitter({
        prewarm: 0.5,
        emissionRate: 20,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 1,
        lifetimeMax: 1,
        fixedStep: 0.05,
        maxSubSteps: 20,
    }, 32);
    assert.ok(prewarmed.time > 0.4);
    assert.ok(prewarmed.aliveCount > 0);

    const paused = createEmitter({
        autoPlay: true,
        emissionRate: 10,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 5,
        lifetimeMax: 5,
        fixedStep: 0.1,
        maxSubSteps: 10,
        maxDelta: 1,
    }, 32);
    paused.pause();
    paused.update(0.5);
    assert.equal(paused.time, 0);
    assert.equal(paused.aliveCount, 0);
    paused.manualStep(0.5);
    close(paused.time, 0.5, 'manualStep 忽略 pause');
    assert.ok(paused.aliveCount > 0);
    assert.equal(paused.isPaused, true);

    const scaled = createEmitter({
        autoPlay: true,
        emissionRate: 10,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 5,
        lifetimeMax: 5,
        fixedStep: 0,
        maxDelta: 10,
    }, 32);
    scaled.timeScale = 0;
    scaled.update(1);
    assert.equal(scaled.time, 0);
    assert.equal(scaled.aliveCount, 0);
    scaled.timeScale = 2;
    scaled.update(0.25);
    close(scaled.time, 0.5, 'timeScale=2 缩放 delta');
    assert.ok(scaled.aliveCount > 0);
    scaled.timeScale = -3;
    assert.equal(scaled.timeScale, 0);
    scaled.timeScale = Number.NaN;
    assert.equal(scaled.timeScale, 0, '非有限值保留当前值');
});

test('ParticleEmitter：图集帧区间 / fps 动画 / randomStartFrame', () => {
    const settings = {
        autoPlay: false,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 5,
        lifetimeMax: 5,
        fixedStep: 0,
        maxDelta: 10,
    };
    const staticEmitter = createEmitter({
        ...settings,
        atlas: {
            columns: 2,
            rows: 2,
            frameStart: 1,
            frameEnd: 2,
            randomStartFrame: false,
            fps: 0,
        },
    }, 4);
    staticEmitter.burst(1);
    const floats = staticEmitter.buffer.floats;
    const uv = PARTICLE_FLOAT_OFFSET.UV;
    close(floats[uv], 0.5, 'atlas uv scaleX');
    close(floats[uv + 1], 0.5, 'atlas uv scaleY');
    close(floats[uv + 2], 0.5, 'frame 1 col');
    close(floats[uv + 3], 0, 'frame 1 row');

    const animated = createEmitter({
        ...settings,
        atlas: {
            columns: 2,
            rows: 2,
            frameStart: 1,
            frameEnd: 2,
            randomStartFrame: false,
            fps: 2,
        },
    }, 4);
    animated.burst(1);
    const animatedFloats = animated.buffer.floats;
    close(animatedFloats[uv + 2], 0.5, 'fps=0 时从 frameStart 开始');
    close(animatedFloats[uv + 3], 0, 'fps=0 时从 frameStart 开始');
    animated.manualStep(0.25);
    close(animatedFloats[uv + 2], 0.5, 'age=0.25 fps=2 仍为 frame 1');
    close(animatedFloats[uv + 3], 0, 'age=0.25 仍为 frame 1');
    animated.manualStep(0.3);
    close(animatedFloats[uv + 2], 0, 'age=0.55 进入 frame 2 col');
    close(animatedFloats[uv + 3], 0.5, 'age=0.55 进入 frame 2 row');

    const randomEmitter = createEmitter({
        ...settings,
        atlas: {
            columns: 2,
            rows: 2,
            frameStart: 1,
            frameEnd: 2,
            randomStartFrame: true,
            fps: 0,
        },
    }, 16);
    randomEmitter.burst(16);
    const randomFloats = randomEmitter.buffer.floats;
    const frames = new Set<string>();
    for (let i = 0; i < 16; i++) {
        const base = i * PARTICLE_INSTANCE_FLOATS + uv;
        const pair = `${randomFloats[base + 2].toFixed(3)},${randomFloats[base + 3].toFixed(3)}`;
        assert.ok(pair === '0.500,0.000' || pair === '0.000,0.500', `随机帧应在 [1,2] 内：${pair}`);
        frames.add(pair);
    }
    assert.equal(frames.size, 2, '多次采样应覆盖 frameStart..frameEnd 两帧');
});

test('ParticleEmitter：FIXED / ADAPTIVE / WORLD 包围体与活跃快照', () => {
    const fixed = createEmitter({
        autoPlay: false,
        shape: PARTICLE_EMITTER_SHAPE.SPHERE,
        shapeRadius: 1,
        speedMin: 0,
        speedMax: 0,
        lifetimeMin: 1,
        lifetimeMax: 1,
        startSize: 0,
        endSize: 0,
        gravity: new Vector3(0, 0, 0),
        fixedStep: 0,
    }, 16);
    fixed.burst(10);
    assert.ok(fixed.localBoundingSphere.radius > 1.7, 'FIXED 包围球包含形状范围');

    const adaptive = createEmitter({
        autoPlay: false,
        boundsMode: PARTICLE_BOUNDS_MODE.ADAPTIVE,
        speedMin: 0,
        speedMax: 0,
        lifetimeMin: 5,
        lifetimeMax: 5,
        startSize: 1,
        endSize: 1,
        gravity: new Vector3(0, 0, 0),
        fixedStep: 0,
    }, 8);
    assert.equal(adaptive.localBoundingSphere.radius, 0);
    adaptive.burst(2);
    assert.ok(adaptive.localBoundingSphere.radius > 0, 'ADAPTIVE 包围球按存活粒子聚合');
    adaptive.clear();
    assert.equal(adaptive.localBoundingSphere.radius, 0);

    const world = createEmitter({
        autoPlay: false,
        simulationSpace: PARTICLE_SIMULATION_SPACE.WORLD,
        shape: PARTICLE_EMITTER_SHAPE.POINT,
        speedMin: 0,
        speedMax: 0,
        lifetimeMin: 5,
        lifetimeMax: 5,
        startSize: 0,
        endSize: 0,
        gravity: new Vector3(0, 0, 0),
        fixedStep: 0,
        maxDelta: 10,
    }, 4);
    const matrix = new Matrix44();
    matrix.setColumn(3, 10, 2, 3, 1);
    world.setWorldMatrix(matrix);
    close(world.localBoundingSphere.x, 10, 'WORLD FIXED 球心 x');
    close(world.localBoundingSphere.y, 2, 'WORLD FIXED 球心 y');
    close(world.localBoundingSphere.z, 3, 'WORLD FIXED 球心 z');
    world.burst(1);
    const live = world.sampleLiveParticles();
    assert.equal(live.count, 1);
    close(live.positions[0], 10, 'WORLD 生成位置 x');
    close(live.positions[1], 2, 'WORLD 生成位置 y');
    close(live.positions[2], 3, 'WORLD 生成位置 z');
    assert.equal(live.positions.length, 3);
    assert.equal(live.rotations.length, 1);
    assert.equal(live.quaternions.length, 0);
    const copy = live.positions;
    copy[0] = 999;
    close(world.sampleLiveParticles().positions[0], 10, '样本为独立拷贝');
});

test('ParticleEmitter：不直接写 PARTICLE_OVERFLOW 统计（避免与组件重复累计）', () => {
    Stats.active(true);
    Stats.flushFrame();
    try {
        const emitter = createEmitter({
            autoPlay: true,
            maxParticles: 1,
            capacity: 1,
            emissionRate: 100,
            gravity: new Vector3(0, 0, 0),
            lifetimeMin: 5,
            lifetimeMax: 5,
            fixedStep: 0.05,
            maxSubSteps: 10,
            maxDelta: 1,
        }, 1);
        emitter.update(0.1);
        assert.ok(emitter.lastOverflow > 0);
        assert.equal(Stats.getFrame(PARTICLE_STATS_TYPE.PARTICLE_OVERFLOW), 0);
        assert.equal(Stats.getFrame(PARTICLE_STATS_TYPE.PARTICLE_SPAWNED), 0);
    } finally {
        Stats.flushFrame();
        Stats.active(false);
    }
});

test('ParticleMeshEmitter：共享采样 / 对齐速度姿态 / 快照 / 能力告警', () => {
    withFakeGPUDevice(() => {
        const buffer = new InstanceBuffer({ capacity: 16, withColor: true, name: 'mesh-test' });
        let emitter!: ParticleMeshEmitterInstance;
        const warnings = captureWarnings(() => {
            emitter = new ParticleMeshEmitter(buffer, {
                autoPlay: false,
                simulationSpace: PARTICLE_SIMULATION_SPACE.WORLD,
                boundsMode: PARTICLE_BOUNDS_MODE.ADAPTIVE,
                atlas: { columns: 2, rows: 2, frameStart: 0, frameEnd: 3, randomStartFrame: true, fps: 0 },
                gravity: new Vector3(0, 0, 0),
                direction: new Vector3(0, 0, 1),
                spread: 0,
                speedMin: 5,
                speedMax: 5,
                lifetimeMin: 5,
                lifetimeMax: 5,
                startSize: 1,
                endSize: 1,
                sizeVariance: 0,
                fixedStep: 0,
                maxDelta: 10,
                meshRotationMode: PARTICLE_MESH_ROTATION_MODE.ALIGN_TO_VELOCITY,
            }, 1);
        });
        assert.equal(warnings.length, 3);
        assert.ok(warnings.some(item => item.includes('simulationSpace')));
        assert.ok(warnings.some(item => item.includes('boundsMode')));
        assert.ok(warnings.some(item => item.includes('atlas')));
        assert.equal(emitter.config.simulationSpace, PARTICLE_SIMULATION_SPACE.LOCAL);
        assert.equal(emitter.config.boundsMode, PARTICLE_BOUNDS_MODE.FIXED);

        emitter.burst(1);
        const live = emitter.sampleLiveParticles();
        assert.equal(live.count, 1);
        assert.equal(live.quaternions.length, 4);
        assert.equal(live.rotations.length, 0);
        const matrix = new Matrix44();
        buffer.getMatrixAt(0, matrix);
        close(matrix.elements[4], 0, '对齐速度 +Y→+Z y 轴 x', 1e-4);
        close(matrix.elements[5], 0, '对齐速度 +Y→+Z y 轴 y', 1e-4);
        assert.ok(matrix.elements[6] > 0.999, '局部 +Y 应对齐速度 +Z');

        emitter.timeScale = 0;
        emitter.manualStep(1);
        close(emitter.time, 0, 'timeScale=0 冻结 manualStep');
        emitter.timeScale = 1;
        emitter.manualStep(0.5);
        close(emitter.time, 0.5, 'mesh manualStep 推进时间');
        emitter.destroy();
        buffer.destroy();
    });
});

test('粒子后端能力矩阵与不支持配置告警', () => {
    const cpu = getParticleBackendCapabilities(PARTICLE_BACKEND.CPU_BILLBOARD);
    assert.deepEqual(cpu.simulationSpaces, [PARTICLE_SIMULATION_SPACE.LOCAL, PARTICLE_SIMULATION_SPACE.WORLD]);
    assert.deepEqual(cpu.boundsModes, [PARTICLE_BOUNDS_MODE.FIXED, PARTICLE_BOUNDS_MODE.ADAPTIVE]);
    assert.equal(cpu.burst, true);
    assert.equal(cpu.prewarm, true);
    assert.equal(cpu.durationControl, true);
    assert.equal(cpu.fixedStep, true);
    assert.equal(cpu.atlas, true);
    assert.equal(cpu.atlasFrameRange, true);
    assert.equal(cpu.manualStep, true);
    assert.equal(cpu.liveSampling, true);
    assert.equal(cpu.timeScale, true);
    assert.equal(cpu.persistentOnDeviceLost, true);

    const gpu = getParticleBackendCapabilities(PARTICLE_BACKEND.GPU_BILLBOARD);
    assert.deepEqual(gpu.simulationSpaces, [PARTICLE_SIMULATION_SPACE.LOCAL]);
    assert.deepEqual(gpu.boundsModes, [PARTICLE_BOUNDS_MODE.FIXED]);
    assert.equal(gpu.burst, false);
    assert.equal(gpu.prewarm, false);
    assert.equal(gpu.durationControl, false);
    assert.equal(gpu.fixedStep, false);
    assert.equal(gpu.atlas, true);
    assert.equal(gpu.atlasFrameRange, true);
    assert.equal(gpu.manualStep, false);
    assert.equal(gpu.liveSampling, false);
    assert.equal(gpu.timeScale, true);
    assert.equal(gpu.persistentOnDeviceLost, false);

    const mesh = getParticleBackendCapabilities(PARTICLE_BACKEND.CPU_MESH);
    assert.deepEqual(mesh.simulationSpaces, [PARTICLE_SIMULATION_SPACE.LOCAL]);
    assert.deepEqual(mesh.boundsModes, [PARTICLE_BOUNDS_MODE.FIXED]);
    assert.equal(mesh.burst, true);
    assert.equal(mesh.prewarm, true);
    assert.equal(mesh.durationControl, true);
    assert.equal(mesh.fixedStep, true);
    assert.equal(mesh.atlas, false);
    assert.equal(mesh.atlasFrameRange, false);
    assert.equal(mesh.manualStep, true);
    assert.equal(mesh.liveSampling, true);

    let gpuFields: string[] = [];
    const gpuWarnings = captureWarnings(() => {
        gpuFields = warnUnsupportedParticleConfig(PARTICLE_BACKEND.GPU_BILLBOARD, {
            simulationSpace: PARTICLE_SIMULATION_SPACE.WORLD,
            boundsMode: PARTICLE_BOUNDS_MODE.ADAPTIVE,
            prewarm: 0.5,
            duration: 2,
            burstCount: 4,
            fixedStep: 1 / 30,
        }, 'GpuTest');
    });
    assert.deepEqual(gpuFields, [
        'simulationSpace',
        'boundsMode',
        'prewarm',
        'duration',
        'burstCount',
        'fixedStep',
    ]);
    assert.equal(gpuWarnings.length, 6);
    assert.ok(gpuWarnings.every(item => item.startsWith('[GpuTest]')));

    const supportedGpuWarnings = captureWarnings(() => {
        gpuFields = warnUnsupportedParticleConfig(PARTICLE_BACKEND.GPU_BILLBOARD, {
            simulationSpace: PARTICLE_SIMULATION_SPACE.LOCAL,
            boundsMode: PARTICLE_BOUNDS_MODE.FIXED,
            atlas: { columns: 2, rows: 2, frameStart: 1, frameEnd: 3, randomStartFrame: true, fps: 4 },
        }, 'GpuTest');
    });
    assert.deepEqual(gpuFields, []);
    assert.equal(supportedGpuWarnings.length, 0);

    let meshFields: string[] = [];
    const meshWarnings = captureWarnings(() => {
        meshFields = warnUnsupportedParticleConfig(PARTICLE_BACKEND.CPU_MESH, {
            simulationSpace: PARTICLE_SIMULATION_SPACE.WORLD,
            boundsMode: PARTICLE_BOUNDS_MODE.ADAPTIVE,
            atlas: { columns: 2, rows: 2, frameStart: 0, frameEnd: 1, randomStartFrame: false, fps: 0 },
        }, 'MeshTest');
    });
    assert.deepEqual(meshFields, ['simulationSpace', 'boundsMode', 'atlas']);
    assert.equal(meshWarnings.length, 3);

    const supportedMeshWarnings = captureWarnings(() => {
        meshFields = warnUnsupportedParticleConfig(PARTICLE_BACKEND.CPU_MESH, {
            simulationSpace: PARTICLE_SIMULATION_SPACE.LOCAL,
            boundsMode: PARTICLE_BOUNDS_MODE.FIXED,
            prewarm: 1,
            fixedStep: 0.02,
        }, 'MeshTest');
    });
    assert.deepEqual(meshFields, []);
    assert.equal(supportedMeshWarnings.length, 0);
});

test('GPU uniform 参数布局', () => {
    const config = resolveParticleEmitterConfig({
        name: 'gpu-params',
        seed: 99,
        gravity: new Vector3(1, 2, 3),
        drag: 0.5,
        direction: new Vector3(0, 1, 0),
        spread: 0.25,
        startColor: new Color4(0.1, 0.2, 0.3, 0.4),
        endColor: new Color4(0.3, 0.2, 0.1, 0),
        shapeSize: new Vector3(2, 4, 6),
        shapeRadius: 1.5,
        speedMin: 1,
        speedMax: 2,
        lifetimeMin: 3,
        lifetimeMax: 4,
        startSize: 0.1,
        endSize: 0.2,
        sizeVariance: 0.3,
        rotationMin: -0.4,
        rotationMax: 0.5,
        angularSpeedMin: 0.6,
        angularSpeedMax: 0.7,
        sizeCurve: PARTICLE_CURVE.EASE_IN,
        colorCurve: PARTICLE_CURVE.EASE_OUT,
        shape: PARTICLE_EMITTER_SHAPE.BOX,
        atlas: {
            columns: 2,
            rows: 4,
            frameStart: 2,
            frameEnd: 6,
            randomStartFrame: true,
            fps: 8,
        },
    });
    const uniform = writeParticleGpuParams(config, {
        delta: 0.016,
        time: 1.5,
        activeCount: 10,
        capacity: 64,
    });
    assert.equal(uniform.length, PARTICLE_GPU_UNIFORM_FLOATS);
    assert.equal(uniform.length, 136);
    closeArray(uniform.slice(0, 4), [1, 2, 3, 0.5], 'uniform gravity/drag');
    closeArray(uniform.slice(4, 8), [0, 1, 0, 0.25], 'uniform direction/spread');
    closeArray(uniform.slice(8, 16), [0.1, 0.2, 0.3, 0.4, 0.3, 0.2, 0.1, 0], 'uniform colors');
    closeArray(uniform.slice(16, 20), [2, 4, 6, 1.5], 'uniform shape');
    close(uniform[20], 0.016, 'delta');
    close(uniform[21], 1.5, 'time');
    assert.equal(uniform[22], 10);
    assert.equal(uniform[23], 64);
    closeArray(uniform.slice(24, 32), [1, 2, 3, 4, 0.1, 0.2, 0.3, -0.4], 'uniform misc1/misc2');
    closeArray(
        uniform.slice(32, 40),
        [0.5, 0.6, 0.7, PARTICLE_CURVE.EASE_IN, PARTICLE_CURVE.EASE_OUT, 99, 2, 2],
        'uniform misc3/misc4'
    );
    closeArray(uniform.slice(40, 48), [4, 8, 1, 0, 2, 6, 5, 0], 'uniform atlas');

    const reused = new Float32Array(PARTICLE_GPU_UNIFORM_FLOATS);
    assert.strictEqual(writeParticleGpuParams(config, {
        delta: 0,
        time: 0,
        activeCount: 0,
        capacity: 1,
    }, reused), reused);
    assert.throws(
        () => writeParticleGpuParams(config, {
            delta: 0,
            time: 0,
            activeCount: 0,
            capacity: 1,
        }, new Float32Array(47)),
        RangeError
    );

    const noAtlas = resolveParticleEmitterConfig({ shape: PARTICLE_EMITTER_SHAPE.SPHERE });
    const noAtlasUniform = writeParticleGpuParams(noAtlas, {
        delta: 0,
        time: 0,
        activeCount: 0,
        capacity: 0,
    });
    assert.equal(noAtlasUniform[38], 1);
    assert.deepEqual(Array.from(noAtlasUniform.slice(39, 48)), [0, 0, 0, 0, 0, 0, 0, 0, 0]);

    assert.equal(PARTICLE_STATS_TYPE.PARTICLE_GPU_DISPATCH, 'particle_gpu_dispatch');
});

test('ParticleEmitterComponent：统计累计单次且与 emitter 状态一致', () => {
    withFakeGPUDevice(() => {
        Stats.active(true);
        Stats.flushFrame();
        try {
            const component = new ParticleEmitterComponent({
                autoPlay: true,
                maxParticles: 1,
                capacity: 1,
                emissionRate: 100,
                gravity: new Vector3(0, 0, 0),
                lifetimeMin: 5,
                lifetimeMax: 5,
                fixedStep: 0.05,
                maxSubSteps: 10,
                maxDelta: 1,
            }, { autoFlush: false });
            component.update(0.1);
            assert.ok(component.emitter.lastOverflow > 0);
            assert.equal(
                Stats.getFrame(PARTICLE_STATS_TYPE.PARTICLE_OVERFLOW),
                component.emitter.lastOverflow,
                'overflow 不应被 emitter 与组件重复累计'
            );
            assert.equal(
                Stats.getFrame(PARTICLE_STATS_TYPE.PARTICLE_SPAWNED),
                component.emitter.lastSpawned
            );
            assert.equal(Stats.getFrame(PARTICLE_STATS_TYPE.PARTICLE_EMITTERS), 1);
            assert.equal(
                Stats.getFrame(PARTICLE_STATS_TYPE.PARTICLE_ALIVE),
                component.emitter.aliveCount
            );
            component.destroy();
        } finally {
            Stats.flushFrame();
            Stats.active(false);
        }
    });
});

test('ParticleGpuEmitterComponent：警告 / stop / restart / clear / play / setActiveCount', () => {
    withFakeGPUDevice(() => {
        const warnings = captureWarnings(() => {
            const component = new ParticleGpuEmitterComponent({
                name: 'gpu-lifecycle',
                emissionRate: 20,
                lifetimeMin: 1,
                lifetimeMax: 1,
                simulationSpace: PARTICLE_SIMULATION_SPACE.WORLD,
                boundsMode: PARTICLE_BOUNDS_MODE.ADAPTIVE,
                prewarm: 0.5,
                duration: 1,
                fixedStep: 1 / 30,
            });
            assert.equal(component.activeCount, 20);
            assert.equal(component.isPaused, false);
            component.timeScale = 0;
            assert.equal(component.timeScale, 0);
            component.timeScale = 1;
            component.setActiveCount(10);
            assert.equal(component.activeCount, 10);
            component.setActiveCount(999);
            assert.equal(component.activeCount, component.simulator.capacity);
            component.setActiveCount(10);
            component.stop();
            assert.equal(component.isStopped, true);
            assert.equal(component.isPaused, true);
            assert.equal(component.activeCount, 0);
            component.play();
            assert.equal(component.isStopped, false);
            assert.equal(component.isPaused, false);
            assert.equal(component.activeCount, 10);
            component.clear();
            assert.equal(component.activeCount, 10);
            component.restart();
            assert.equal(component.activeCount, 10);
            component.destroy();
        });
        assert.ok(warnings.length >= 5);
        assert.ok(warnings.some(item => item.includes('simulationSpace')));
        assert.ok(warnings.some(item => item.includes('boundsMode')));
        assert.ok(warnings.some(item => item.includes('prewarm')));
        assert.ok(warnings.some(item => item.includes('duration')));
        assert.ok(warnings.some(item => item.includes('fixedStep')));
    });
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
        console.error(`particle-step0: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`particle-step0: ${tests.length} tests passed`);
})();
