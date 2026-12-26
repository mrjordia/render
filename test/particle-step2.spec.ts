/// <reference types="node" />
/**
 * 粒子系统 Step 2：力场、地面碰撞与销毁边界测试。
 *
 * 覆盖：
 * - `forces` / `floorCollision` / `killBounds` 配置默认值、归一化、深拷贝与截断告警；
 * - 力场合加速度（wind / vortex / attractor / repeller / turbulence）与确定性值噪声；
 * - 地面反弹 / 摩擦 / 销毁与盒形销毁边界；
 * - CPU billboard 与 CPU mesh 的力场 / 碰撞积分一致性；
 * - GPU uniform 新布局（136 floats，力场槽位与碰撞 / 边界参数）。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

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
    computeParticleForcesAcceleration,
    MAX_PARTICLE_FORCES,
    PARTICLE_EMITTER_SHAPE,
    PARTICLE_GPU_UNIFORM_FLOATS,
    ParticleBuffer,
    ParticleEmitter,
    ParticleMeshEmitter,
    resolveParticleCollision,
    resolveParticleEmitterConfig,
    writeParticleGpuParams,
} = require('../src/particle') as typeof import('../src/particle');
const { InstanceBuffer } = require('../src/geometry/instance-buffer') as typeof import('../src/geometry/instance-buffer');
const { Vector3 } = require('../src/math/vector3') as typeof import('../src/math/vector3');
const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');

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
    expected: ArrayLike<number>,
    message: string,
    epsilon = 1e-5
): void {
    assert.equal(actual.length, expected.length, `${message}：长度不匹配`);
    for (let i = 0; i < expected.length; i++) {
        close(actual[i], expected[i], `${message}[${i}]`, epsilon);
    }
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
    }
}

function baseSingleParticleConfig(
    overrides: Parameters<typeof resolveParticleEmitterConfig>[0] = {}
): Parameters<typeof resolveParticleEmitterConfig>[0] {
    return {
        autoPlay: false,
        capacity: 8,
        maxParticles: 8,
        seed: 7,
        shape: PARTICLE_EMITTER_SHAPE.POINT,
        direction: new Vector3(0, 1, 0),
        spread: 0,
        speedMin: 0,
        speedMax: 0,
        lifetimeMin: 10,
        lifetimeMax: 10,
        startSize: 1,
        endSize: 1,
        sizeVariance: 0,
        gravity: new Vector3(0, 0, 0),
        fixedStep: 0,
        maxDelta: 10,
        ...overrides,
    };
}

function createEmitter(
    config: Parameters<typeof resolveParticleEmitterConfig>[0],
    capacity = 8
): ParticleEmitterInstance {
    return new ParticleEmitter(new ParticleBuffer({ capacity, name: 'particle-step2' }), config);
}

test('配置契约：forces / floorCollision / killBounds 默认值、归一化与深拷贝', () => {
    const defaults = resolveParticleEmitterConfig();
    assert.deepEqual(defaults.forces, []);
    assert.equal(defaults.floorCollision, null);
    assert.equal(defaults.killBounds, null);
    assert.equal(MAX_PARTICLE_FORCES, 4);

    const rawAxis = new Vector3(0, 0, 0);
    const rawAcceleration = new Vector3(1, 2, 3);
    const rawMin = new Vector3(-1, -2, -3);
    const rawMax = new Vector3(4, 5, 6);
    const resolved = resolveParticleEmitterConfig({
        forces: [{
            type: 'vortex',
            axis: rawAxis,
            acceleration: rawAcceleration,
            seed: 0x1FFFFFF,
        }],
        floorCollision: { height: 2, bounce: 2, friction: -1 },
        killBounds: {
            min: rawMin,
            max: rawMax,
        },
    });
    assert.equal(resolved.forces.length, 1);
    const vortex = resolved.forces[0];
    assert.equal(vortex.type, 'vortex');
    closeArray([vortex.axis!.x, vortex.axis!.y, vortex.axis!.z], [0, 1, 0], '零轴回退到 +Y');
    closeArray(
        [vortex.acceleration!.x, vortex.acceleration!.y, vortex.acceleration!.z],
        [1, 2, 3],
        '加速度深拷贝'
    );
    assert.equal(vortex.strength, 1);
    assert.equal(vortex.frequency, 1);
    assert.equal(vortex.amplitude, 1);
    assert.equal(vortex.seed, 0xFFFFFF, 'seed 取低 24 位');
    rawAxis.x = 9;
    rawAcceleration.x = 9;
    rawMin.x = 99;
    rawMax.x = 99;
    close(vortex.axis!.x, 0, 'axis 深拷贝');
    close(vortex.acceleration!.x, 1, 'acceleration 深拷贝');
    close(resolved.killBounds!.min.x, -1, 'killBounds min 深拷贝');
    close(resolved.killBounds!.max.x, 4, 'killBounds max 深拷贝');

    assert.equal(resolved.floorCollision!.height, 2);
    assert.equal(resolved.floorCollision!.bounce, 1, 'bounce 钳制到 1');
    assert.equal(resolved.floorCollision!.friction, 0, 'friction 钳制到 0');
    assert.equal(resolved.floorCollision!.kill, false);

    const floorDefaults = resolveParticleEmitterConfig({ floorCollision: {} });
    assert.equal(floorDefaults.floorCollision!.height, 0);
    assert.equal(floorDefaults.floorCollision!.bounce, 0.5);
    assert.equal(floorDefaults.floorCollision!.friction, 0);
    assert.equal(floorDefaults.floorCollision!.kill, false);

    const boundsDefaults = resolveParticleEmitterConfig({
        killBounds: {
            min: new Vector3(Number.NaN, 1, 2),
            max: new Vector3(Number.POSITIVE_INFINITY, 4, 5),
        },
    });
    assert.equal(boundsDefaults.killBounds!.min.x, -Infinity);
    assert.equal(boundsDefaults.killBounds!.max.x, Infinity);

    const invalidBounds = resolveParticleEmitterConfig({
        killBounds: {
            min: new Vector3(Number.NaN, 1, 2),
            max: new Vector3(Number.POSITIVE_INFINITY, 4, 5),
        },
    });
    assert.equal(invalidBounds.killBounds!.min.x, -Infinity);
    assert.equal(invalidBounds.killBounds!.max.x, Infinity);

    const normalizedAxis = resolveParticleEmitterConfig({
        forces: [{ type: 'vortex', axis: new Vector3(3, 4, 0) }],
    }).forces[0].axis!;
    close(normalizedAxis.x, 0.6, '轴归一化 x');
    close(normalizedAxis.y, 0.8, '轴归一化 y');
});

test('配置告警：未知力场忽略，超过上限截断', () => {
    let unknownResolved: ReturnType<typeof resolveParticleEmitterConfig> | null = null;
    const unknownWarnings = captureWarnings(() => {
        unknownResolved = resolveParticleEmitterConfig({
            forces: [{ type: 'unknown' as 'wind' }],
        });
    });
    assert.equal(unknownResolved!.forces.length, 0);
    assert.equal(unknownWarnings.length, 1);
    assert.ok(unknownWarnings[0].includes('未知'));

    let truncated: ReturnType<typeof resolveParticleEmitterConfig> | null = null;
    const many = [1, 2, 3, 4, 5].map(() => ({
        type: 'wind' as const,
        acceleration: new Vector3(1, 0, 0),
    }));
    const truncateWarnings = captureWarnings(() => {
        truncated = resolveParticleEmitterConfig({ forces: many });
    });
    assert.equal(truncated!.forces.length, MAX_PARTICLE_FORCES);
    assert.equal(truncateWarnings.length, 1);
    assert.ok(truncateWarnings[0].includes('forces'));
});

test('computeParticleForcesAcceleration：wind / vortex / attractor / repeller 解析值', () => {
    const out = new Vector3();

    computeParticleForcesAcceleration([{
        type: 'wind',
        acceleration: new Vector3(1, -2, 3),
    }], 4, 5, 6, out);
    closeArray([out.x, out.y, out.z], [1, -2, 3], 'wind 恒定加速度');

    computeParticleForcesAcceleration([{
        type: 'vortex',
        axis: new Vector3(0, 1, 0),
        center: new Vector3(0, 0, 0),
        strength: 2,
    }], 1, 2, 0, out);
    closeArray([out.x, out.y, out.z], [0, 0, -2], 'vortex 切向加速度');

    computeParticleForcesAcceleration([{
        type: 'attractor',
        position: new Vector3(0, 0, 0),
        strength: 1,
    }], 3, 0, 0, out);
    closeArray([out.x, out.y, out.z], [-1 / 9, 0, 0], 'attractor 解析值');

    computeParticleForcesAcceleration([{
        type: 'repeller',
        position: new Vector3(0, 0, 0),
        strength: 2,
    }], 3, 0, 0, out);
    closeArray([out.x, out.y, out.z], [2 / 9, 0, 0], 'repeller 解析值');

    computeParticleForcesAcceleration([{
        type: 'attractor',
        position: new Vector3(3, 0, 0),
        strength: 1,
    }], 3, 0, 0, out);
    closeArray([out.x, out.y, out.z], [0, 0, 0], '目标重合时跳过避免 NaN');

    computeParticleForcesAcceleration([
        { type: 'wind', acceleration: new Vector3(1, 0, 0) },
        { type: 'attractor', position: new Vector3(0, 0, 0), strength: 1 },
    ], 3, 0, 0, out);
    closeArray([out.x, out.y, out.z], [8 / 9, 0, 0], '多力场线性叠加');
});

test('computeParticleForcesAcceleration：turbulence 确定性、种子与幅值', () => {
    const out = new Vector3();
    const forces = [{
        type: 'turbulence' as const,
        frequency: 1.5,
        amplitude: 2,
        seed: 123,
    }];
    computeParticleForcesAcceleration(forces, 0.7, 1.2, -0.4, out);
    const first = [out.x, out.y, out.z];
    computeParticleForcesAcceleration(forces, 0.7, 1.2, -0.4, out);
    closeArray([out.x, out.y, out.z], first, '同位置同种子确定');

    const otherSeed = new Vector3();
    computeParticleForcesAcceleration([{
        type: 'turbulence',
        frequency: 1.5,
        amplitude: 2,
        seed: 124,
    }], 0.7, 1.2, -0.4, otherSeed);
    assert.ok(
        Math.abs(otherSeed.x - first[0]) > 1e-6
        || Math.abs(otherSeed.y - first[1]) > 1e-6
        || Math.abs(otherSeed.z - first[2]) > 1e-6,
        '不同种子应得到不同扰动'
    );
    for (const value of first) {
        assert.ok(Number.isFinite(value), 'turbulence 分量有限');
        assert.ok(value >= -2 - 1e-5 && value <= 2 + 1e-5, `turbulence 幅值越界: ${value}`);
    }
    assert.ok(
        Math.abs(first[0]) + Math.abs(first[1]) + Math.abs(first[2]) > 1e-6,
        'turbulence 不应恒为零'
    );
});

test('resolveParticleCollision：地面反弹、摩擦、kill 与 killBounds', () => {
    const positions = new Float32Array([0, -1, 0]);
    const velocities = new Float32Array([3, -4, 0]);
    const removed = resolveParticleCollision(
        positions,
        velocities,
        0,
        { height: 0, bounce: 0.5, friction: 0.25, kill: false },
        null
    );
    assert.equal(removed, false);
    closeArray(positions, [0, 0, 0], '地面位置推回');
    closeArray(velocities, [2.25, 2, 0], '法向反弹与切向摩擦');

    const upVel = new Float32Array([2, 3, 4]);
    const upPos = new Float32Array([0, -1, 0]);
    resolveParticleCollision(
        upPos,
        upVel,
        0,
        { height: 0, bounce: 0.5, friction: 0.5, kill: false },
        null
    );
    closeArray(upVel, [1, 3, 2], '法向向上不反弹，切向仍摩擦');

    const killPos = new Float32Array([0, -1, 0]);
    const killVel = new Float32Array([0, -4, 0]);
    assert.equal(
        resolveParticleCollision(killPos, killVel, 0, { height: 0, bounce: 0.5, friction: 0, kill: true }, null),
        true,
        '地面 kill 返回移除'
    );

    const insidePos = new Float32Array([0, 0, 0]);
    const insideVel = new Float32Array([0, 0, 0]);
    assert.equal(
        resolveParticleCollision(insidePos, insideVel, 0, null, {
            min: new Vector3(-1, -1, -1),
            max: new Vector3(1, 1, 1),
        }),
        false,
        '边界内不销毁'
    );
    for (const [x, y, z] of [
        [-2, 0, 0],
        [2, 0, 0],
        [0, -2, 0],
        [0, 2, 0],
        [0, 0, -2],
        [0, 0, 2],
    ]) {
        const p = new Float32Array([x, y, z]);
        const v = new Float32Array([0, 0, 0]);
        assert.equal(
            resolveParticleCollision(p, v, 0, null, {
                min: new Vector3(-1, -1, -1),
                max: new Vector3(1, 1, 1),
            }),
            true,
            `越界销毁 (${x}, ${y}, ${z})`
        );
    }
});

test('ParticleEmitter：风场 + 重力半隐式积分、地面碰撞与销毁', () => {
    const windEmitter = createEmitter(baseSingleParticleConfig({
        forces: [{ type: 'wind', acceleration: new Vector3(2, 0, 0) }],
        gravity: new Vector3(0, -10, 0),
    }));
    windEmitter.burst(1);
    windEmitter.manualStep(0.5);
    const windLive = windEmitter.sampleLiveParticles();
    closeArray(windLive.velocities.slice(0, 3), [1, -5, 0], '合力速度');
    closeArray(windLive.positions.slice(0, 3), [0.5, -2.5, 0], '合力位置');

    const bounceEmitter = createEmitter(baseSingleParticleConfig({
        gravity: new Vector3(0, -10, 0),
        floorCollision: { height: -1, bounce: 0.5, friction: 0, kill: false },
    }));
    bounceEmitter.burst(1);
    bounceEmitter.manualStep(1);
    const bounceLive = bounceEmitter.sampleLiveParticles();
    close(bounceLive.positions[1], -1, '碰撞后 y 位于地面');
    close(bounceLive.velocities[1], 5, '法向速度按 bounce 反射');

    const frictionEmitter = createEmitter(baseSingleParticleConfig({
        speedMin: 5,
        speedMax: 5,
        direction: new Vector3(1, 0, 0),
        floorCollision: { height: 1, bounce: 0.5, friction: 0.25, kill: false },
    }));
    frictionEmitter.burst(1);
    frictionEmitter.manualStep(1);
    const frictionLive = frictionEmitter.sampleLiveParticles();
    close(frictionLive.positions[0], 5, '水平位移');
    close(frictionLive.positions[1], 1, '碰撞后 y 位于地面');
    close(frictionLive.velocities[0], 3.75, '切向速度乘 1-friction');

    const killEmitter = createEmitter(baseSingleParticleConfig({
        floorCollision: { height: 1, kill: true },
    }));
    killEmitter.burst(1);
    killEmitter.manualStep(0.1);
    assert.equal(killEmitter.aliveCount, 0, '地面 kill 移除粒子');
    assert.equal(killEmitter.lastRemoved, 1);

    const boundsEmitter = createEmitter(baseSingleParticleConfig({
        forces: [{ type: 'wind', acceleration: new Vector3(2, 0, 0) }],
        killBounds: {
            min: new Vector3(-1, -1, -1),
            max: new Vector3(1, 1, 1),
        },
    }));
    boundsEmitter.burst(1);
    boundsEmitter.manualStep(1);
    assert.equal(boundsEmitter.aliveCount, 0, 'killBounds 移除越界粒子');
    assert.equal(boundsEmitter.lastRemoved, 1);

    const insideEmitter = createEmitter(baseSingleParticleConfig({
        forces: [{ type: 'wind', acceleration: new Vector3(2, 0, 0) }],
        killBounds: {
            min: new Vector3(-5, -5, -5),
            max: new Vector3(5, 5, 5),
        },
    }));
    insideEmitter.burst(1);
    insideEmitter.manualStep(1);
    assert.equal(insideEmitter.aliveCount, 1, '边界内粒子保留');
});

test('ParticleMeshEmitter：与 CPU billboard 的力场 / 碰撞结果一致', () => {
    withFakeGPUDevice(() => {
        const config = baseSingleParticleConfig({
            forces: [{ type: 'wind', acceleration: new Vector3(1, 0, 0) }],
            gravity: new Vector3(0, -2, 0),
            floorCollision: { height: 0, bounce: 0.5, friction: 0.1, kill: false },
        });
        const billboard = createEmitter(config, 4);
        billboard.burst(1);
        billboard.manualStep(0.5);
        const billboardLive = billboard.sampleLiveParticles();

        let mesh!: ParticleMeshEmitterInstance;
        let meshBuffer!: InstanceType<typeof InstanceBuffer>;
        meshBuffer = new InstanceBuffer({ capacity: 4, withColor: true, name: 'particle-step2-mesh' });
        mesh = new ParticleMeshEmitter(meshBuffer, config, 1);
        mesh.burst(1);
        mesh.manualStep(0.5);
        const meshLive = mesh.sampleLiveParticles();
        assert.equal(meshLive.count, 1);
        closeArray(meshLive.positions.slice(0, 3), billboardLive.positions.slice(0, 3), '力场/碰撞位置一致');
        closeArray(
            meshLive.velocities.slice(0, 3),
            billboardLive.velocities.slice(0, 3),
            '力场/碰撞速度一致'
        );

        mesh.destroy();
        meshBuffer.destroy();
    });
});

test('GPU uniform：力场槽位、碰撞与 killBounds 布局', () => {
    assert.equal(PARTICLE_GPU_UNIFORM_FLOATS, 136);
    const config = resolveParticleEmitterConfig({
        forces: [
            { type: 'wind', acceleration: new Vector3(1, 2, 3) },
            {
                type: 'vortex',
                axis: new Vector3(0, 1, 0),
                center: new Vector3(4, 5, 6),
                strength: 2,
            },
            {
                type: 'attractor',
                position: new Vector3(7, 8, 9),
                strength: 3,
            },
            {
                type: 'turbulence',
                frequency: 0.5,
                amplitude: 1.5,
                seed: 0x123456,
            },
        ],
        floorCollision: { height: -2, bounce: 0.25, friction: 0.75, kill: false },
        killBounds: {
            min: new Vector3(-1, -2, -3),
            max: new Vector3(4, 5, 6),
        },
    });
    const uniform = writeParticleGpuParams(config, {
        delta: 0.016,
        time: 1,
        activeCount: 2,
        capacity: 8,
    });
    assert.equal(uniform.length, 136);
    assert.equal(uniform[51], 4, 'forceCount');

    closeArray(uniform.slice(72, 84), [
        1, 0, 0, 0,
        1, 2, 3, 0,
        0, 0, 0, 0,
    ], 'wind 槽位');
    closeArray(uniform.slice(84, 96), [
        2, 2, 0, 0,
        4, 5, 6, 0,
        0, 1, 0, 0,
    ], 'vortex 槽位');
    closeArray(uniform.slice(96, 108), [
        3, 3, 0, 0,
        7, 8, 9, 0,
        0, 0, 0, 0,
    ], 'attractor 槽位');
    closeArray(uniform.slice(108, 120), [
        5, 0, 0.5, 1.5,
        0, 0, 0, 0x123456,
        0, 0, 0, 0,
    ], 'turbulence 槽位');
    closeArray(uniform.slice(120, 128), [
        1, -2, 0.25, 0.75,
        0, 1, 0, 0,
    ], '地面碰撞与边界启用');
    closeArray(uniform.slice(128, 132), [-1, -2, -3, 0], 'killBounds min');
    closeArray(uniform.slice(132, 136), [4, 5, 6, 0], 'killBounds max');

    const repeller = resolveParticleEmitterConfig({
        forces: [{ type: 'repeller', position: new Vector3(1, 0, 0), strength: 2 }],
        floorCollision: { kill: true },
    });
    const repellerUniform = writeParticleGpuParams(repeller, {
        delta: 0,
        time: 0,
        activeCount: 0,
        capacity: 0,
    });
    assert.equal(repellerUniform[72], 4, 'repeller 类型码');
    close(repellerUniform[73], 2, 'repeller 强度');
    closeArray(repellerUniform.slice(76, 79), [1, 0, 0], 'repeller 位置');
    assert.equal(repellerUniform[124], 1, 'floorKill 标志');

    const emptyConfig = resolveParticleEmitterConfig();
    const reused = new Float32Array(136).fill(99);
    writeParticleGpuParams(emptyConfig, {
        delta: 0,
        time: 0,
        activeCount: 0,
        capacity: 0,
    }, reused);
    assert.equal(reused[51], 0);
    closeArray(reused.slice(72, 120), new Array(48).fill(0), '无 forces 时清空力场槽位');
    closeArray(reused.slice(120, 128), new Array(8).fill(0), '无碰撞时关闭标志');
    assert.ok(reused[128] < -1e38, '无 killBounds 时 min 使用有限哨兵');
    assert.ok(reused[132] > 1e38, '无 killBounds 时 max 使用有限哨兵');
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
        console.error(`\n粒子 Step 2 测试失败：${failed}/${tests.length}`);
        process.exit(1);
    }
    console.log(`\n粒子 Step 2 测试通过：${tests.length}/${tests.length}`);
})();
