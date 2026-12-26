/// <reference types="node" />
/**
 * 纹理采样器缓存与 AbstractTexture.getSampler 集成测试。
 *
 * 使用最小假 GPU 设备覆盖：惰性创建、按缓存键共享 / 隔离、引用计数释放、
 * 设备恢复重建（GPUSamplerResource.recreate）、UV 默认值与告警去重。
 */
import { strict as assert } from 'node:assert';
import {
    TEXTURE_FILTER_MODE,
    TEXTURE_FORMAT,
    TEXTURE_WRAP_MODE,
} from '../src/constant';
import { COLOR_SPACE } from '../src/color/color-space';
import { setGPUDeviceProvider } from '../src/core/gpu-device-provider';
import { TextureSamplerCache } from '../src/texture/sampler-cache';
import {
    normalizeTextureSamplerOptions,
} from '../src/texture/texture-sampler';
import type { TextureSamplerOptions } from '../src/texture/texture-sampler';
import { TextureCreateOptions } from '../src/texture/texture-options';
import { AbstractTexture } from '../src/texture/abstract-texture';
import type { GPUTextureResource } from '../src/core/resource/gpu-texture-resource';

const createdDescriptors: GPUSamplerDescriptor[] = [];
let nextSamplerId = 1;

const fakeDevice = {
    createSampler(desc: GPUSamplerDescriptor): GPUSampler {
        createdDescriptors.push({ ...desc });
        return { id: nextSamplerId++ } as unknown as GPUSampler;
    },
} as unknown as GPUDevice;

function makeSamplerOptions(overrides: Partial<TextureSamplerOptions> = {}): TextureSamplerOptions {
    return {
        minFilter: TEXTURE_FILTER_MODE.LINEAR,
        magFilter: TEXTURE_FILTER_MODE.LINEAR,
        mipFilter: TEXTURE_FILTER_MODE.LINEAR,
        wrapU: TEXTURE_WRAP_MODE.REPEAT,
        wrapV: TEXTURE_WRAP_MODE.REPEAT,
        anisotropy: 1,
        ...overrides,
    };
}

function makeTextureOptions(overrides: Partial<TextureCreateOptions> = {}): TextureCreateOptions {
    return {
        width: 4,
        height: 4,
        format: TEXTURE_FORMAT.RGBA_8_UNORM,
        colorSpace: COLOR_SPACE.SRGB,
        ...makeSamplerOptions(),
        generateMipmap: false,
        sampleCount: 1,
        uvOffset: [0, 0],
        uvScale: [1, 1],
        uvRotation: 0,
        ...overrides,
    };
}

class TestTexture extends AbstractTexture<TextureCreateOptions> {
    public constructor(opt: TextureCreateOptions) {
        super('TestTexture', '', opt);
    }

    protected setDescriptor(): GPUTextureDescriptor {
        return {
            size: [1, 1],
            format: TEXTURE_FORMAT.RGBA_8_UNORM,
            usage: 0,
        } as GPUTextureDescriptor;
    }

    protected generateTextureResource(): GPUTextureResource | null {
        return null;
    }

    public resize(_width: number, _height: number): void { }

    public recreate(): void { }

    public destroy(): void {
        if (this.destroyed) return;
        this.finalizeDestroy();
    }
}

function setupTest(): void {
    createdDescriptors.length = 0;
    nextSamplerId = 1;
    TextureSamplerCache.instance.clear();
    setGPUDeviceProvider(() => fakeDevice);
}

function teardownTest(): void {
    TextureSamplerCache.instance.clear();
    setGPUDeviceProvider(null);
}

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('samplerKey 惰性计算，getSampler 首次创建并复用', () => {
    const opt = makeTextureOptions({
        wrapU: TEXTURE_WRAP_MODE.MIRROR_REPEAT,
        wrapV: TEXTURE_WRAP_MODE.REPEAT,
        anisotropy: 4,
    });
    const texture = new TestTexture(opt);
    try {
        const expected = normalizeTextureSamplerOptions(opt);
        assert.equal(texture.samplerKey, expected.cacheKey);
        assert.equal(createdDescriptors.length, 0, '读取 samplerKey 不应创建采样器');

        const sampler = texture.getSampler();
        assert.equal(createdDescriptors.length, 1);
        assert.deepEqual(createdDescriptors[0], expected.descriptor);
        assert.equal(texture.getSampler(), sampler);
        assert.equal(createdDescriptors.length, 1);
        assert.equal(TextureSamplerCache.instance.size, 1);
        assert.equal(TextureSamplerCache.instance.getRefCount(texture.samplerKey), 1);

        texture.destroy();
        assert.equal(TextureSamplerCache.instance.size, 0);
        assert.throws(() => texture.getSampler(), /已销毁/);
    } finally {
        texture.destroy();
    }
});

test('同配置纹理共享采样器，不同配置隔离，销毁按引用释放', () => {
    const textureA = new TestTexture(makeTextureOptions());
    const textureB = new TestTexture(makeTextureOptions());
    const textureC = new TestTexture(makeTextureOptions({
        wrapV: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
    }));
    try {
        const samplerA = textureA.getSampler();
        const samplerB = textureB.getSampler();
        const keyA = textureA.samplerKey;

        assert.equal(samplerA, samplerB);
        assert.equal(createdDescriptors.length, 1);
        assert.equal(TextureSamplerCache.instance.size, 1);
        assert.equal(TextureSamplerCache.instance.getRefCount(keyA), 2);

        const samplerC = textureC.getSampler();
        assert.notEqual(samplerC, samplerA);
        assert.equal(createdDescriptors.length, 2);
        assert.equal(TextureSamplerCache.instance.size, 2);

        textureA.destroy();
        assert.equal(TextureSamplerCache.instance.getRefCount(keyA), 1);
        assert.equal(textureB.getSampler(), samplerA);

        textureB.destroy();
        assert.equal(TextureSamplerCache.instance.getRefCount(keyA), 0);
        assert.equal(TextureSamplerCache.instance.size, 1);

        textureC.destroy();
        assert.equal(TextureSamplerCache.instance.size, 0);
    } finally {
        textureA.destroy();
        textureB.destroy();
        textureC.destroy();
    }
});

test('设备恢复重建可复用：GPUSamplerResource.recreate 后返回新采样器', () => {
    const options = makeTextureOptions({ anisotropy: 4 });
    const acquired = TextureSamplerCache.instance.acquire(options);
    const texture = new TestTexture(options);
    try {
        const firstSampler = acquired.resource.sampler;
        const revision = acquired.resource.revision;
        assert.equal(createdDescriptors.length, 1);
        assert.equal(texture.getSampler(), firstSampler);

        // Device loss 后 ResourceManager.recreateAll() 会走同一路径。
        acquired.resource.recreate();

        assert.equal(acquired.resource.revision, revision + 1);
        assert.notEqual(acquired.resource.sampler, firstSampler);
        assert.equal(createdDescriptors.length, 2);
        assert.equal(texture.getSampler(), acquired.resource.sampler);
    } finally {
        texture.destroy();
        TextureSamplerCache.instance.clear();
    }
});

test('AbstractTexture UV 默认值为 identity，缺失字段回退', () => {
    const complete = new TestTexture(makeTextureOptions({
        uvOffset: [0.25, 0.5],
        uvScale: [2, 3],
        uvRotation: 0.5,
    }));
    const partialOptions = makeTextureOptions() as TextureCreateOptions;
    delete (partialOptions as Partial<TextureCreateOptions>).uvOffset;
    delete (partialOptions as Partial<TextureCreateOptions>).uvScale;
    delete (partialOptions as Partial<TextureCreateOptions>).uvRotation;
    const partial = new TestTexture(partialOptions);
    try {
        assert.deepEqual(complete.uvOffset, [0.25, 0.5]);
        assert.deepEqual(complete.uvScale, [2, 3]);
        assert.equal(complete.uvRotation, 0.5);

        assert.deepEqual(partial.uvOffset, [0, 0]);
        assert.deepEqual(partial.uvScale, [1, 1]);
        assert.equal(partial.uvRotation, 0);
    } finally {
        complete.destroy();
        partial.destroy();
    }
});

test('clear 释放全部资源，release 对缺失键幂等', () => {
    const acquiredA = TextureSamplerCache.instance.acquire(makeSamplerOptions());
    const acquiredB = TextureSamplerCache.instance.acquire(makeSamplerOptions());
    assert.equal(acquiredA.resource, acquiredB.resource);
    assert.equal(TextureSamplerCache.instance.getRefCount(acquiredA.key), 2);

    TextureSamplerCache.instance.release('missing-key');
    TextureSamplerCache.instance.clear();

    assert.equal(TextureSamplerCache.instance.size, 0);
    assert.equal(acquiredA.resource.destroyed, true);
    TextureSamplerCache.instance.release(acquiredA.key);
});

test('anisotropy 规范化告警只在缓存条目首次创建时输出', () => {
    const options = makeTextureOptions({ anisotropy: 64 });
    const textureA = new TestTexture(options);
    const textureB = new TestTexture(options);
    const warnings: string[] = [];
    const originalWarn = console.warn;
    try {
        console.warn = (...args: unknown[]) => {
            warnings.push(args.map(String).join(' '));
        };
        textureA.getSampler();
        textureB.getSampler();
        assert.equal(warnings.length, 1);
        assert.ok(warnings[0].includes('anisotropy'));
    } finally {
        console.warn = originalWarn;
        textureA.destroy();
        textureB.destroy();
    }
});

let failed = 0;
for (const [name, run] of tests) {
    setupTest();
    try {
        run();
        console.log(`  ok - ${name}`);
    } catch (error) {
        failed++;
        console.error(`  FAIL - ${name}`);
        console.error(error);
    } finally {
        teardownTest();
    }
}

if (failed > 0) {
    console.error(`texture-sampler-cache: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`texture-sampler-cache: ${tests.length} tests passed`);
