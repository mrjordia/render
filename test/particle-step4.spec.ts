/// <reference types="node" />
/**
 * 粒子系统 Step 4：程序化 sprite 工具与性能预算统计测试。
 *
 * 覆盖：
 * - `generateParticleSpritePixels` 四种形状的像素/alpha 特征、尺寸钳制与确定性；
 * - `createParticleSpriteTexture` 通过 CanvasTexture 上传像素（伪 DOM / GPU 设备）；
 * - `PARTICLE_SORT_MS` 统计键与 `ParticleEmitter.lastSortMs` 重置 / 统计累计。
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
    createParticleSpriteTexture,
    generateParticleSpritePixels,
    PARTICLE_BILLBOARD_MODE,
    PARTICLE_EMITTER_SHAPE,
    PARTICLE_SORT_MODE,
    PARTICLE_SPRITE_KIND,
    PARTICLE_STATS_TYPE,
    ParticleBuffer,
    ParticleEmitter,
    ParticleEmitterComponent,
} = require('../src/particle') as typeof import('../src/particle');
const { Vector3 } = require('../src/math/vector3') as typeof import('../src/math/vector3');
const { Stats } = require('../src/util/stats') as typeof import('../src/util/stats');
const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { ResourceManager } = require('../src/core/resource/resource-manager') as typeof import('../src/core/resource/resource-manager');

type ParticleSpritePixels = ReturnType<typeof generateParticleSpritePixels>;
type ParticleEmitterInstance = InstanceType<typeof ParticleEmitter>;

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

function alphaAt(pixels: ParticleSpritePixels, x: number, y: number): number {
    return pixels.data[(y * pixels.width + x) * 4 + 3];
}

function close(actual: number, expected: number, message: string, epsilon = 1e-5): void {
    assert.ok(Math.abs(actual - expected) < epsilon, `${message}：期望 ${expected}，实际 ${actual}`);
}

let copiedSource: unknown = null;
let captureCanvasContext: {
    putImageDataCalls: number;
    lastData: Uint8ClampedArray | null;
} | null = null;

class FakeCanvas {
    public width = 0;
    public height = 0;
    private readonly _context = {
        createImageData: (width: number, height: number) => ({
            width,
            height,
            data: new Uint8ClampedArray(width * height * 4),
        }),
        putImageData: (imageData: { data: Uint8ClampedArray }) => {
            captureCanvasContext!.putImageDataCalls++;
            captureCanvasContext!.lastData = imageData.data;
        },
    };
    public getContext(): unknown {
        return this._context;
    }
}

const fakeDevice = {
    queue: {
        writeBuffer(): void { },
        writeTexture(): void { },
        copyExternalImageToTexture(
            source: { source: unknown },
            _destination: unknown,
            extent: [number, number]
        ): void {
            copiedSource = source.source;
            assert.ok(extent[0] > 0 && extent[1] > 0, 'copyExternalImageToTexture 应提供尺寸');
        },
    },
    createBuffer(desc: GPUBufferDescriptor): GPUBuffer {
        return {
            size: desc.size,
            destroy(): void { },
        } as unknown as GPUBuffer;
    },
    createTexture(): GPUTexture {
        return {
            createView(): GPUTextureView {
                return { __kind: 'view' } as unknown as GPUTextureView;
            },
            destroy(): void { },
        } as unknown as GPUTexture;
    },
    createSampler(): GPUSampler {
        return { __kind: 'sampler' } as unknown as GPUSampler;
    },
    createBindGroupLayout(): GPUBindGroupLayout {
        return { __kind: 'layout' } as unknown as GPUBindGroupLayout;
    },
    createBindGroup(): GPUBindGroup {
        return { __kind: 'bindGroup' } as unknown as GPUBindGroup;
    },
} as unknown as GPUDevice;

function withFakeSpriteEnvironment(run: () => void): void {
    const originalDocument = (globalThis as { document?: unknown }).document;
    setGPUDeviceProvider(() => fakeDevice);
    copiedSource = null;
    captureCanvasContext = { putImageDataCalls: 0, lastData: null };
    const fakeDocument = {
        createElement(tag: string): FakeCanvas {
            assert.equal(tag, 'canvas', 'sprite 工具只应创建 canvas');
            return new FakeCanvas();
        },
    };
    (globalThis as { document?: unknown }).document = fakeDocument;
    try {
        run();
    } finally {
        (globalThis as { document?: unknown }).document = originalDocument;
        const originalLog = console.log;
        console.log = () => { };
        try {
            ResourceManager.instance.releaseAll();
        } finally {
            console.log = originalLog;
        }
        setGPUDeviceProvider(null);
    }
}

test('程序化 sprite：SOFT_CIRCLE 径向衰减与尺寸钳制', () => {
    const pixels = generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SOFT_CIRCLE, { size: 33 });
    assert.equal(pixels.width, 33);
    assert.equal(pixels.height, 33);
    assert.equal(pixels.data.length, 33 * 33 * 4);

    const center = 16;
    assert.ok(alphaAt(pixels, center, center) > 240, '中心应接近不透明');
    assert.equal(alphaAt(pixels, 0, 0), 0, '角落 alpha 应为 0');
    assert.equal(alphaAt(pixels, 32, 32), 0, '角落 alpha 应为 0');
    const centerIndex = (center * 33 + center) * 4;
    assert.deepEqual(Array.from(pixels.data.slice(centerIndex, centerIndex + 3)), [255, 255, 255]);

    let previous = alphaAt(pixels, center, center);
    for (let x = center + 1; x < 33; x++) {
        const current = alphaAt(pixels, x, center);
        assert.ok(current <= previous, `alpha 应沿半径单调不增：x=${x}`);
        previous = current;
    }

    assert.equal(generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SOFT_CIRCLE, { size: 2 }).width, 8);
    assert.equal(generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SOFT_CIRCLE, { size: 9999 }).width, 512);
    assert.equal(generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SOFT_CIRCLE, { size: Number.NaN }).width, 64);
});

test('程序化 sprite：SPARK / RING / SMOKE 形状特征与确定性', () => {
    const size = 33;
    const center = 16;
    const spark = generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SPARK, { size });
    assert.ok(alphaAt(spark, center, center) > 200, '火花中心应明亮');
    assert.equal(alphaAt(spark, 0, 0), 0, '火花角落应为透明');
    assert.ok(
        alphaAt(spark, center + 8, center) > alphaAt(spark, center + 6, center + 6),
        '水平射线应比同半径对角线更亮'
    );

    const ring = generateParticleSpritePixels(PARTICLE_SPRITE_KIND.RING, { size });
    assert.equal(alphaAt(ring, center, center), 0, '圆环中心应透明');
    assert.ok(alphaAt(ring, center + 11, center) > 200, '圆环带应有高 alpha');
    assert.equal(alphaAt(ring, 0, 0), 0, '圆环角落应透明');

    const smokeA = generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SMOKE, { size, seed: 7 });
    const smokeB = generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SMOKE, { size, seed: 7 });
    const smokeC = generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SMOKE, { size, seed: 8 });
    assert.deepEqual(Array.from(smokeA.data), Array.from(smokeB.data), '同种子烟雾应确定');
    assert.notDeepEqual(Array.from(smokeA.data), Array.from(smokeC.data), '不同种子烟雾应不同');
    assert.equal(alphaAt(smokeA, 0, 0), 0, '烟雾角落应为透明');
    assert.ok(alphaAt(smokeA, center, center) > 20, '烟雾中心应有非零 alpha');

    const alphas = new Set<number>();
    for (let y = 8; y < 25; y += 2) {
        for (let x = 8; x < 25; x += 2) {
            alphas.add(alphaAt(smokeA, x, y));
        }
    }
    assert.ok(alphas.size > 4, '烟雾内部应包含噪声变化');
});

test('createParticleSpriteTexture：画布写入与 CanvasTexture 上传', () => {
    withFakeSpriteEnvironment(() => {
        const expected = generateParticleSpritePixels(PARTICLE_SPRITE_KIND.SPARK, { size: 16 });
        const texture = createParticleSpriteTexture(PARTICLE_SPRITE_KIND.SPARK, {
            size: 16,
            name: 'step4-sprite',
        });
        try {
            assert.equal(texture.name, 'step4-sprite');
            assert.deepEqual(texture.getSize(), [16, 16]);
            assert.ok(copiedSource instanceof FakeCanvas, '应通过 copyExternalImageToTexture 上传画布');
            assert.equal(captureCanvasContext!.putImageDataCalls, 1);
            assert.deepEqual(
                Array.from(captureCanvasContext!.lastData!),
                Array.from(expected.data),
                '上传的像素应与纯函数输出一致'
            );
        } finally {
            texture.destroy();
        }
    });
});

test('性能统计：PARTICLE_SORT_MS 与 lastSortMs 重置 / 组件累计', () => {
    assert.equal(PARTICLE_STATS_TYPE.PARTICLE_SORT_MS, 'particle_sort_ms');

    const config = {
        autoPlay: false,
        capacity: 16,
        maxParticles: 16,
        seed: 9,
        shape: PARTICLE_EMITTER_SHAPE.LINE,
        shapeSize: new Vector3(10, 0, 0),
        speedMin: 0,
        speedMax: 0,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 10,
        lifetimeMax: 10,
        fixedStep: 0,
        maxDelta: 10,
        billboardMode: PARTICLE_BILLBOARD_MODE.SCREEN,
        sortMode: PARTICLE_SORT_MODE.CAMERA,
    };
    const emitter: ParticleEmitterInstance = new ParticleEmitter(
        new ParticleBuffer({ capacity: 16, name: 'step4-sort-ms' }),
        config
    );
    emitter.burst(12);
    emitter.setSortCameraPosition(new Vector3(100, 0, 0));
    emitter.manualStep(0.001);
    assert.ok(emitter.lastSortMs >= 0, '排序耗时应为非负数');
    emitter.setSortCameraPosition(null);
    emitter.manualStep(0.001);
    assert.equal(emitter.lastSortMs, 0, '无相机位置时排序耗时应归零');

    withFakeSpriteEnvironment(() => {
        Stats.active(true);
        Stats.flushFrame();
        try {
            const component = new ParticleEmitterComponent({
                autoPlay: false,
                capacity: 16,
                maxParticles: 16,
                seed: 21,
                shape: PARTICLE_EMITTER_SHAPE.LINE,
                shapeSize: new Vector3(10, 0, 0),
                speedMin: 0,
                speedMax: 0,
                gravity: new Vector3(0, 0, 0),
                lifetimeMin: 10,
                lifetimeMax: 10,
                fixedStep: 0,
                maxDelta: 10,
                sortMode: PARTICLE_SORT_MODE.CAMERA,
            }, { autoFlush: false });
            try {
                component.burst(12);
                component.update(0.001, new Vector3(100, 0, 0));
                close(
                    Stats.getFrame(PARTICLE_STATS_TYPE.PARTICLE_SORT_MS),
                    component.emitter.lastSortMs,
                    '组件累计排序耗时'
                );
            } finally {
                component.destroy();
            }
        } finally {
            Stats.flushFrame();
            Stats.active(false);
        }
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
        console.error(`\n粒子 Step 4 测试失败：${failed}/${tests.length}`);
        process.exit(1);
    }
    console.log(`\n粒子 Step 4 测试通过：${tests.length}/${tests.length}`);
})();
