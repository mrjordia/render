/// <reference types="node" />
/**
 * 粒子系统 Step 1：发射形状扩展与多段颜色渐变测试。
 *
 * 覆盖：
 * - 新增 `CONE / RING / HEMISPHERE / LINE` 形状配置归一化、采样分布与 FIXED 包围体；
 * - `colorStops` 解析（排序 / 钳制 / 深拷贝 / 最多 4 个）、纯函数求值与 CPU billboard / 网格粒子打包；
 * - `colorCurve` 先作用于寿命进度再查颜色停止点；
 * - GPU uniform 新布局（形状码 / 形状附加参数 / 颜色停止点）。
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
    computeParticleFixedBounds,
    createParticleRandom,
    evaluateParticleColorStops,
    evaluateParticleCurve,
    MAX_PARTICLE_COLOR_STOPS,
    PARTICLE_CURVE,
    PARTICLE_EMITTER_SHAPE,
    PARTICLE_FLOAT_OFFSET,
    PARTICLE_GPU_UNIFORM_FLOATS,
    ParticleBuffer,
    ParticleEmitter,
    ParticleMeshEmitter,
    resolveParticleEmitterConfig,
    sampleParticleShapePosition,
    writeParticleGpuParams,
} = require('../src/particle') as typeof import('../src/particle');
const { InstanceBuffer } = require('../src/geometry/instance-buffer') as typeof import('../src/geometry/instance-buffer');
const { Color4 } = require('../src/math/color4') as typeof import('../src/math/color4');
const { Aabb } = require('../src/math/aabb') as typeof import('../src/math/aabb');
const { Sphere } = require('../src/math/sphere') as typeof import('../src/math/sphere');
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
    expected: readonly number[],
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

function createEmitter(
    config: Parameters<typeof resolveParticleEmitterConfig>[0],
    capacity = 32
): ParticleEmitterInstance {
    return new ParticleEmitter(new ParticleBuffer({ capacity, name: 'particle-step1' }), config);
}

function readPackedColor(emitter: ParticleEmitterInstance): number[] {
    const base = PARTICLE_FLOAT_OFFSET.COLOR;
    const floats = emitter.buffer.floats;
    return [floats[base], floats[base + 1], floats[base + 2], floats[base + 3]];
}

test('配置契约：shapeInnerRadius / shapeHeight 归一化与 colorStops 解析', () => {
    const defaults = resolveParticleEmitterConfig();
    assert.equal(defaults.shapeInnerRadius, 0);
    assert.equal(defaults.shapeHeight, 1);
    assert.equal(defaults.colorStops, null);

    const clamped = resolveParticleEmitterConfig({
        shapeRadius: 2,
        shapeInnerRadius: 5,
        shapeHeight: -3,
    });
    assert.equal(clamped.shapeInnerRadius, 2, 'innerRadius 应钳制到外半径');
    assert.equal(clamped.shapeHeight, 0, '负高度应钳制为 0');

    const invalid = resolveParticleEmitterConfig({
        shapeRadius: 2,
        shapeInnerRadius: Number.NaN,
        shapeHeight: Number.NaN,
    });
    assert.equal(invalid.shapeInnerRadius, 0);
    assert.equal(invalid.shapeHeight, 1);

    const red = new Color4(1, 0, 0, 1);
    const green = new Color4(0, 1, 0, 0.5);
    const blue = new Color4(0, 0, 1, 0);
    const resolved = resolveParticleEmitterConfig({
        colorStops: [
            { time: 1.2, color: blue },
            { time: 0.5, color: green },
            { time: -0.4, color: red },
            { time: Number.NaN, color: red },
        ],
    });
    const stops = resolved.colorStops!;
    assert.equal(stops.length, 4);
    closeArray(stops.map(item => item.time), [0, 0, 0.5, 1], 'colorStops 排序与钳制');
    closeArray(
        [stops[2].color.r, stops[2].color.g, stops[2].color.b, stops[2].color.a],
        [0, 1, 0, 0.5],
        'colorStops 中间帧颜色'
    );
    red.r = 0.25;
    green.g = 0.25;
    close(stops[0].color.r, 1, 'colorStops 深拷贝 red');
    close(stops[2].color.g, 1, 'colorStops 深拷贝 green');

    const empty = resolveParticleEmitterConfig({ colorStops: [] });
    assert.equal(empty.colorStops, null);

    const many = [
        { time: 0.0, color: red },
        { time: 0.25, color: green },
        { time: 0.5, color: blue },
        { time: 0.75, color: red },
        { time: 1.0, color: green },
    ];
    let truncated: ReturnType<typeof resolveParticleEmitterConfig> | null = null;
    const warnings = captureWarnings(() => {
        truncated = resolveParticleEmitterConfig({ colorStops: many });
    });
    assert.equal(truncated!.colorStops!.length, MAX_PARTICLE_COLOR_STOPS);
    assert.equal(warnings.length, 1);
    assert.ok(warnings[0].includes('colorStops'));
});

test('evaluateParticleColorStops：首尾钳制、分段线性与空数组', () => {
    const stops = resolveParticleEmitterConfig({
        colorStops: [
            { time: 0, color: new Color4(1, 0, 0, 1) },
            { time: 0.5, color: new Color4(0, 1, 0, 0.5) },
            { time: 1, color: new Color4(0, 0, 1, 0) },
        ],
    }).colorStops!;
    const out = new Color4();
    evaluateParticleColorStops(stops, -1, out);
    closeArray([out.r, out.g, out.b, out.a], [1, 0, 0, 1], '小于首帧钳制');
    evaluateParticleColorStops(stops, 0.25, out);
    closeArray([out.r, out.g, out.b, out.a], [0.5, 0.5, 0, 0.75], '第一段插值');
    evaluateParticleColorStops(stops, 0.5, out);
    closeArray([out.r, out.g, out.b, out.a], [0, 1, 0, 0.5], '中间关键帧');
    evaluateParticleColorStops(stops, 0.75, out);
    closeArray([out.r, out.g, out.b, out.a], [0, 0.5, 0.5, 0.25], '第二段插值');
    evaluateParticleColorStops(stops, 2, out);
    closeArray([out.r, out.g, out.b, out.a], [0, 0, 1, 0], '大于末帧钳制');

    const untouched = new Color4(0.2, 0.3, 0.4, 0.5);
    evaluateParticleColorStops([], 0.5, untouched);
    closeArray([untouched.r, untouched.g, untouched.b, untouched.a], [0.2, 0.3, 0.4, 0.5], '空关键帧');
});

test('形状采样：CONE / RING / HEMISPHERE / LINE', () => {
    const random = createParticleRandom(101);
    const out = new Vector3();

    for (let i = 0; i < 256; i++) {
        sampleParticleShapePosition(
            PARTICLE_EMITTER_SHAPE.CONE,
            1,
            new Vector3(1, 1, 1),
            random,
            out,
            { height: 2 }
        );
        assert.ok(out.y >= -1e-5 && out.y <= 2 + 1e-5, `圆锥 y 越界: ${out.y}`);
        const radial = Math.hypot(out.x, out.z);
        assert.ok(radial <= out.y * 0.5 + 1e-4, `圆锥径向越界: r=${radial}, y=${out.y}`);
    }

    for (let i = 0; i < 256; i++) {
        sampleParticleShapePosition(
            PARTICLE_EMITTER_SHAPE.RING,
            2,
            new Vector3(1, 1, 1),
            random,
            out,
            { innerRadius: 1 }
        );
        const radial = Math.hypot(out.x, out.z);
        assert.ok(radial >= 1 - 1e-4 && radial <= 2 + 1e-4, `圆环半径越界: ${radial}`);
        close(out.y, 0, '圆环 y=0');
    }

    for (let i = 0; i < 256; i++) {
        sampleParticleShapePosition(
            PARTICLE_EMITTER_SHAPE.HEMISPHERE,
            1.5,
            new Vector3(1, 1, 1),
            random,
            out
        );
        assert.ok(Math.hypot(out.x, out.y, out.z) <= 1.5 + 1e-5);
        assert.ok(out.y >= 0);
    }

    for (let i = 0; i < 128; i++) {
        sampleParticleShapePosition(
            PARTICLE_EMITTER_SHAPE.LINE,
            1,
            new Vector3(4, 1, 1),
            random,
            out
        );
        assert.ok(out.x >= -2 - 1e-5 && out.x <= 2 + 1e-5);
        close(out.y, 0, '线段 y=0');
        close(out.z, 0, '线段 z=0');
    }

    const zeroLineRandom = createParticleRandom(55);
    sampleParticleShapePosition(
        PARTICLE_EMITTER_SHAPE.LINE,
        1,
        new Vector3(0, 1, 1),
        zeroLineRandom,
        out
    );
    close(out.x, 0, '零长度线段 x=0');
    assert.equal(zeroLineRandom(), createParticleRandom(55)(), '零长度线段不消耗随机数');

    sampleParticleShapePosition(
        PARTICLE_EMITTER_SHAPE.RING,
        1,
        new Vector3(1, 1, 1),
        random,
        out,
        { innerRadius: 5 }
    );
    assert.ok(Math.hypot(out.x, out.z) <= 1 + 1e-4, 'innerRadius 超外半径时按外半径处理');
});

test('FIXED 包围体：新形状本地范围', () => {
    const base: Parameters<typeof resolveParticleEmitterConfig>[0] = {
        speedMin: 0,
        speedMax: 0,
        lifetimeMin: 1,
        lifetimeMax: 1,
        startSize: 0,
        endSize: 0,
        sizeVariance: 0,
        gravity: new Vector3(0, 0, 0),
    };
    const sphere = new Sphere(0, 0, 0, 0);
    const aabb = new Aabb(0, 0, 0, 0, 0, 0);

    const cone = resolveParticleEmitterConfig({
        ...base,
        shape: PARTICLE_EMITTER_SHAPE.CONE,
        shapeRadius: 1,
        shapeHeight: 2,
    });
    computeParticleFixedBounds(cone, sphere, aabb);
    close(sphere.x, 0, '圆锥包围球心 x');
    close(sphere.y, 1, '圆锥包围球心 y');
    close(sphere.z, 0, '圆锥包围球心 z');
    close(sphere.radius, Math.sqrt(3), '圆锥包围球半径');

    const ring = resolveParticleEmitterConfig({
        ...base,
        shape: PARTICLE_EMITTER_SHAPE.RING,
        shapeRadius: 2,
    });
    computeParticleFixedBounds(ring, sphere, aabb);
    close(sphere.y, 0, '圆环包围球心 y');
    close(sphere.radius, Math.hypot(2, 0, 2), '圆环包围球半径');

    const hemisphere = resolveParticleEmitterConfig({
        ...base,
        shape: PARTICLE_EMITTER_SHAPE.HEMISPHERE,
        shapeRadius: 2,
    });
    computeParticleFixedBounds(hemisphere, sphere, aabb);
    close(sphere.y, 1, '半球包围球心 y');
    close(sphere.radius, Math.hypot(2, 1, 2), '半球包围球半径');

    const line = resolveParticleEmitterConfig({
        ...base,
        shape: PARTICLE_EMITTER_SHAPE.LINE,
        shapeSize: new Vector3(4, 1, 1),
    });
    computeParticleFixedBounds(line, sphere, aabb);
    close(sphere.x, 0, '线段包围球心 x');
    close(sphere.radius, 2, '线段包围球半径');
});

test('CPU billboard：多段颜色渐变打包与 colorCurve 联动', () => {
    const stops = [
        { time: 0, color: new Color4(1, 0, 0, 1) },
        { time: 0.5, color: new Color4(0, 1, 0, 0.5) },
        { time: 1, color: new Color4(0, 0, 1, 0) },
    ];
    const emitter = createEmitter({
        autoPlay: false,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 40,
        lifetimeMax: 40,
        speedMin: 0,
        speedMax: 0,
        fixedStep: 0,
        maxDelta: 100,
        colorStops: stops,
    }, 4);
    emitter.burst(1);
    closeArray(readPackedColor(emitter), [1, 0, 0, 1], 't=0');
    emitter.manualStep(10);
    closeArray(readPackedColor(emitter), [0.5, 0.5, 0, 0.75], 't=0.25');
    emitter.manualStep(10);
    closeArray(readPackedColor(emitter), [0, 1, 0, 0.5], 't=0.5');
    emitter.manualStep(10);
    closeArray(readPackedColor(emitter), [0, 0.5, 0.5, 0.25], 't=0.75');

    const curved = createEmitter({
        autoPlay: false,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 40,
        lifetimeMax: 40,
        speedMin: 0,
        speedMax: 0,
        fixedStep: 0,
        maxDelta: 100,
        colorCurve: PARTICLE_CURVE.EASE_IN,
        colorStops: stops,
    }, 4);
    curved.burst(1);
    curved.manualStep(20); // 寿命 t=0.5，ease-in 后 colorT=0.25
    closeArray(readPackedColor(curved), [0.5, 0.5, 0, 0.75], 'colorCurve 先作用于寿命进度');
});

test('CPU 网格粒子：多段颜色渐变', () => {
    withFakeGPUDevice(() => {
        const buffer = new InstanceBuffer({ capacity: 8, withColor: true, name: 'mesh-color-test' });
        const emitter: ParticleMeshEmitterInstance = new ParticleMeshEmitter(buffer, {
            autoPlay: false,
            gravity: new Vector3(0, 0, 0),
            lifetimeMin: 40,
            lifetimeMax: 40,
            speedMin: 0,
            speedMax: 0,
            startSize: 1,
            endSize: 1,
            sizeVariance: 0,
            fixedStep: 0,
            maxDelta: 100,
            colorStops: [
                { time: 0, color: new Color4(1, 0, 0, 1) },
                { time: 0.5, color: new Color4(0, 1, 0, 0.5) },
                { time: 1, color: new Color4(0, 0, 1, 0) },
            ],
        }, 1);
        emitter.burst(1);
        const color = new Color4();
        buffer.getColorAt(0, color);
        closeArray([color.r, color.g, color.b, color.a], [1, 0, 0, 1], 'mesh t=0');
        emitter.manualStep(20);
        buffer.getColorAt(0, color);
        closeArray([color.r, color.g, color.b, color.a], [0, 1, 0, 0.5], 'mesh t=0.5');
        emitter.destroy();
        buffer.destroy();
    });
});

test('GPU uniform：新形状码、形状参数与颜色停止点布局', () => {
    const stops = [
        { time: 0, color: new Color4(1, 0, 0, 1) },
        { time: 0.5, color: new Color4(0, 1, 0, 0.5) },
        { time: 1, color: new Color4(0, 0, 1, 0) },
    ];
    const config = resolveParticleEmitterConfig({
        shape: PARTICLE_EMITTER_SHAPE.CONE,
        shapeRadius: 1.5,
        shapeInnerRadius: 0.3,
        shapeHeight: 2.5,
        colorStops: stops,
    });
    const uniform = writeParticleGpuParams(config, {
        delta: 0.016,
        time: 0.5,
        activeCount: 4,
        capacity: 8,
    });
    assert.equal(uniform.length, PARTICLE_GPU_UNIFORM_FLOATS);
    assert.equal(uniform.length, 136);
    close(uniform[19], 1.5, 'shapeRadius 写入 shapeSize.w');
    assert.equal(uniform[38], 3, 'CONE 形状码');
    close(uniform[48], 0.3, 'shapeInnerRadius');
    close(uniform[49], 2.5, 'shapeHeight');
    assert.equal(uniform[50], 3, 'colorStopCount');
    assert.equal(uniform[51], 0);
    closeArray(uniform.slice(52, 56), [0, 0.5, 1, 0], '颜色停止时间');
    closeArray(uniform.slice(56, 60), [1, 0, 0, 1], '颜色停止 0');
    closeArray(uniform.slice(60, 64), [0, 1, 0, 0.5], '颜色停止 1');
    closeArray(uniform.slice(64, 68), [0, 0, 1, 0], '颜色停止 2');
    closeArray(uniform.slice(68, 72), [0, 0, 0, 0], '未使用颜色停止 3');

    const codes = [
        [PARTICLE_EMITTER_SHAPE.POINT, 0],
        [PARTICLE_EMITTER_SHAPE.SPHERE, 1],
        [PARTICLE_EMITTER_SHAPE.BOX, 2],
        [PARTICLE_EMITTER_SHAPE.CONE, 3],
        [PARTICLE_EMITTER_SHAPE.RING, 4],
        [PARTICLE_EMITTER_SHAPE.HEMISPHERE, 5],
        [PARTICLE_EMITTER_SHAPE.LINE, 6],
    ] as const;
    for (const [shape, code] of codes) {
        const resolved = resolveParticleEmitterConfig({ shape });
        const data = writeParticleGpuParams(resolved, {
            delta: 0,
            time: 0,
            activeCount: 0,
            capacity: 0,
        });
        assert.equal(data[38], code, `形状码 ${shape}`);
    }

    const noStops = resolveParticleEmitterConfig({ shape: PARTICLE_EMITTER_SHAPE.LINE });
    const noStopUniform = writeParticleGpuParams(noStops, {
        delta: 0,
        time: 0,
        activeCount: 0,
        capacity: 0,
    });
    assert.equal(noStopUniform[50], 0);
    closeArray(noStopUniform.slice(52, 72), new Array(20).fill(0), '无 colorStops 时停止点全为 0');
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
        console.error(`particle-step1: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }
    console.log(`particle-step1: ${tests.length} tests passed`);
})();
