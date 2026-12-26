/// <reference types="node" />
/**
 * NPOT mip 生成测试。
 *
 * 覆盖：非 2 次幂 / 奇数尺寸 mip 层级计算、纹理描述符用途、
 * 多级 compute dispatch、resize 后重新计算层级、不支持格式安全关闭 mip。
 */
import { strict as assert } from 'node:assert';
import {
    TEXTURE_FILTER_MODE,
    TEXTURE_FORMAT,
    TEXTURE_WRAP_MODE,
} from '../src/constant';
import { COLOR_SPACE } from '../src/color/color-space';
import type { TextureCreateOptions } from '../src/texture/texture-options';

const g = globalThis as unknown as Record<string, unknown>;
g.GPUShaderStage = { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
g.GPUTextureUsage = {
    COPY_SRC: 1,
    COPY_DST: 2,
    TEXTURE_BINDING: 4,
    STORAGE_BINDING: 8,
    RENDER_ATTACHMENT: 16,
};

const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { GPUTexturePool } = require('../src/core/render/gpu-texture-pool') as typeof import('../src/core/render/gpu-texture-pool');
const {
    calcMaxMipLevel,
    configureMipmapGeneration,
    supportsMipComputeFormat,
} = require('../src/texture/texture-options') as typeof import('../src/texture/texture-options');
const { resetMipComputePipelines } = require('../src/texture/mip-compute') as typeof import('../src/texture/mip-compute');
const { BaseTexture } = require('../src/texture/base-texture') as typeof import('../src/texture/base-texture');
const { ImageTexture } = require('../src/texture/image-texture') as typeof import('../src/texture/image-texture');
const { CanvasTexture } = require('../src/texture/canvas-texture') as typeof import('../src/texture/canvas-texture');
const { VideoTexture } = require('../src/texture/video-texture') as typeof import('../src/texture/video-texture');

interface DispatchRecord {
    readonly x: number;
    readonly y: number;
    readonly z: number;
}

const createdTextureDescriptors: GPUTextureDescriptor[] = [];
const viewDescriptors: GPUTextureViewDescriptor[] = [];
const dispatches: DispatchRecord[] = [];
const shaderCodes: string[] = [];

const fakeDevice = {
    queue: {
        writeTexture(): void { },
        copyExternalImageToTexture(): void { },
        submit(): void { },
    },
    createTexture(desc: GPUTextureDescriptor): GPUTexture {
        createdTextureDescriptors.push(desc);
        return {
            createView(viewDesc?: GPUTextureViewDescriptor): GPUTextureView {
                if (viewDesc) viewDescriptors.push(viewDesc);
                return { viewDesc } as unknown as GPUTextureView;
            },
            destroy(): void { },
        } as unknown as GPUTexture;
    },
    createBindGroupLayout(): GPUBindGroupLayout {
        return {} as GPUBindGroupLayout;
    },
    createPipelineLayout(): GPUPipelineLayout {
        return {} as GPUPipelineLayout;
    },
    createShaderModule(desc: GPUShaderModuleDescriptor): GPUShaderModule {
        shaderCodes.push(desc.code);
        return {} as GPUShaderModule;
    },
    createComputePipeline(): GPUComputePipeline {
        return {} as GPUComputePipeline;
    },
    createBindGroup(): GPUBindGroup {
        return {} as GPUBindGroup;
    },
    createCommandEncoder(): GPUCommandEncoder {
        return {
            beginComputePass(): GPUComputePassEncoder {
                return {
                    setPipeline(): void { },
                    setBindGroup(): void { },
                    dispatchWorkgroups(x: number, y: number, z = 1): void {
                        dispatches.push({ x, y, z });
                    },
                    end(): void { },
                } as unknown as GPUComputePassEncoder;
            },
            finish(): GPUCommandBuffer {
                return {} as GPUCommandBuffer;
            },
        } as unknown as GPUCommandEncoder;
    },
} as unknown as GPUDevice;

function makeOptions(overrides: Partial<TextureCreateOptions> = {}): TextureCreateOptions {
    return {
        width: 8,
        height: 8,
        format: TEXTURE_FORMAT.RGBA_8_UNORM,
        colorSpace: COLOR_SPACE.LINEAR_SRGB,
        minFilter: TEXTURE_FILTER_MODE.LINEAR,
        magFilter: TEXTURE_FILTER_MODE.LINEAR,
        mipFilter: TEXTURE_FILTER_MODE.LINEAR,
        wrapU: TEXTURE_WRAP_MODE.REPEAT,
        wrapV: TEXTURE_WRAP_MODE.REPEAT,
        generateMipmap: false,
        anisotropy: 0,
        sampleCount: 1,
        uvOffset: [0, 0],
        uvScale: [1, 1],
        uvRotation: 0,
        ...overrides,
    };
}

function setupTest(): void {
    createdTextureDescriptors.length = 0;
    viewDescriptors.length = 0;
    dispatches.length = 0;
    shaderCodes.length = 0;
    setGPUDeviceProvider(() => fakeDevice);
    GPUTexturePool.instance.clearAll();
    resetMipComputePipelines();
}

function teardownTest(): void {
    GPUTexturePool.instance.clearAll();
    resetMipComputePipelines();
    setGPUDeviceProvider(null);
}

function captureWarnings<T>(run: () => T): { value: T; warnings: string[] } {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    try {
        return { value: run(), warnings };
    } finally {
        console.warn = originalWarn;
    }
}

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('NPOT / 奇数尺寸 mip 层级计算与格式保护', () => {
    assert.equal(calcMaxMipLevel(5, 3), 3);
    assert.equal(calcMaxMipLevel(7, 5), 3);
    assert.equal(supportsMipComputeFormat(TEXTURE_FORMAT.RGBA_8_UNORM), true);
    assert.equal(supportsMipComputeFormat(TEXTURE_FORMAT.RGBA_16_FLOAT), false);

    const valid = makeOptions({ generateMipmap: true });
    assert.equal(configureMipmapGeneration('npot', 5, 3, valid), 3);
    assert.equal(valid.generateMipmap, true);

    const singlePixel = makeOptions({ generateMipmap: true });
    assert.equal(configureMipmapGeneration('one', 1, 1, singlePixel), 1);
    assert.equal(singlePixel.generateMipmap, false, '1×1 纹理无需生成 mip');

    const unsupported = makeOptions({
        generateMipmap: true,
        format: TEXTURE_FORMAT.RGBA_16_FLOAT,
    });
    const unsupportedResult = captureWarnings(() =>
        configureMipmapGeneration('hdr', 5, 3, unsupported)
    );
    assert.equal(unsupportedResult.value, 1);
    assert.equal(unsupported.generateMipmap, false);
    assert.ok(unsupportedResult.warnings.some(w => w.includes('rgba16float')));

    const msaa = makeOptions({ generateMipmap: true, sampleCount: 4 });
    const msaaSResult = captureWarnings(() =>
        configureMipmapGeneration('msaa', 5, 3, msaa)
    );
    assert.equal(msaaSResult.value, 1);
    assert.equal(msaa.generateMipmap, false);
    assert.ok(msaaSResult.warnings.some(w => w.includes('sampleCount=4')));
});

test('BaseTexture NPOT 创建完整 mip 链并逐层 dispatch', () => {
    const texture = BaseTexture.create('base-npot', {
        width: 5,
        height: 3,
        generateMipmap: true,
    });
    try {
        const desc = texture.textureResource.descriptor;
        assert.deepEqual(desc.size, [5, 3]);
        assert.equal(desc.mipLevelCount, 3);
        assert.equal(texture.mipLevelCount, 3);
        assert.ok(((desc.usage as number) & GPUTextureUsage.STORAGE_BINDING) !== 0);
        assert.equal(dispatches.length, 2);
        assert.deepEqual(dispatches, [
            { x: 1, y: 1, z: 1 },
            { x: 1, y: 1, z: 1 },
        ]);
        assert.ok(
            viewDescriptors.some(v => v.baseMipLevel === 2 && v.mipLevelCount === 1),
            '应创建最高 mip 层的单层视图'
        );
        assert.ok(shaderCodes.some(code => code.includes('textureDimensions(srcTex)')));
    } finally {
        texture.destroy();
    }
});

test('BaseTexture resize 后重新计算 NPOT mip 层级', () => {
    const texture = BaseTexture.create('base-resize', {
        width: 8,
        height: 8,
        generateMipmap: true,
    });
    try {
        assert.equal(texture.mipLevelCount, 4);
        texture.resize(5, 3);
        assert.equal(texture.mipLevelCount, 3);
        assert.deepEqual(texture.textureResource.descriptor.size, [5, 3]);
        assert.equal(texture.textureResource.descriptor.mipLevelCount, 3);
    } finally {
        texture.destroy();
    }
});

test('ImageTexture / CanvasTexture / VideoTexture 支持 NPOT mip', () => {
    const bitmap = { width: 7, height: 5, close(): void { } } as unknown as ImageBitmap;
    const image = ImageTexture.createFromBitmap('img-npot', 'img.png', bitmap, {
        generateMipmap: true,
    });
    try {
        assert.equal(image.mipLevelCount, 3);
        assert.equal(image.textureResource.descriptor.mipLevelCount, 3);
        assert.ok(((image.textureResource.descriptor.usage as number) & GPUTextureUsage.STORAGE_BINDING) !== 0);
        assert.ok(shaderCodes.some(code => code.includes('linearToSrgb')), 'ImageTexture 默认 sRGB 应创建 sRGB mip 管线');
    } finally {
        image.destroy();
    }

    const canvas = { width: 7, height: 5 } as unknown as HTMLCanvasElement;
    const canvasTexture = CanvasTexture.create('canvas-npot', canvas, {
        generateMipmap: true,
    });
    try {
        assert.equal(canvasTexture.mipLevelCount, 3);
        assert.equal(canvasTexture.textureResource.descriptor.mipLevelCount, 3);
    } finally {
        canvasTexture.destroy();
    }

    const video = {
        videoWidth: 7,
        videoHeight: 5,
        width: 7,
        height: 5,
        readyState: 2,
        addEventListener(): void { },
        removeEventListener(): void { },
    } as unknown as HTMLVideoElement;
    const videoTexture = VideoTexture.create('video-npot', video, false, {
        generateMipmap: true,
    });
    try {
        assert.equal(videoTexture.mipLevelCount, 3);
        assert.equal(videoTexture.textureResource.descriptor.mipLevelCount, 3);
    } finally {
        videoTexture.destroy();
    }
});

test('不支持的纹理格式关闭 mip 并保持无 STORAGE_BINDING', () => {
    const result = captureWarnings(() => BaseTexture.create('hdr-npot', {
        width: 5,
        height: 3,
        format: TEXTURE_FORMAT.RGBA_16_FLOAT,
        generateMipmap: true,
    }));
    const texture = result.value;
    try {
        const desc = texture.textureResource.descriptor;
        assert.equal(desc.mipLevelCount, 1);
        assert.equal(texture.mipLevelCount, 1);
        assert.equal(((desc.usage as number) & GPUTextureUsage.STORAGE_BINDING), 0);
        assert.equal(dispatches.length, 0);
        assert.ok(result.warnings.some(w => w.includes('rgba16float')));
    } finally {
        texture.destroy();
    }
});

(async () => {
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
        console.error(`texture-mip-npot: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }

    console.log(`texture-mip-npot: ${tests.length} tests passed`);
})();
