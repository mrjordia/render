/// <reference types="node" />
/**
 * 动态反射 Step 1：ReflectionCubeTexture 与 ReflectionProbeTarget 资源测试。
 *
 * 覆盖：cube descriptor / mip 层级、face 视图缓存与越界校验、
 * faceSize 重建、颜色格式回退、深度附件与设备恢复。
 */
import { strict as assert } from 'node:assert';
import { CUBE_FACE, TEXTURE_FORMAT } from '../src/constant';

const g = globalThis as unknown as Record<string, unknown>;
g.GPUTextureUsage = {
    COPY_SRC: 1,
    COPY_DST: 2,
    TEXTURE_BINDING: 4,
    STORAGE_BINDING: 8,
    RENDER_ATTACHMENT: 16,
};

const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { GPUTexturePool } = require('../src/core/render/gpu-texture-pool') as typeof import('../src/core/render/gpu-texture-pool');
const { ReflectionCubeTexture } = require('../src/texture/reflection-cube-texture') as typeof import('../src/texture/reflection-cube-texture');
const {
    ReflectionProbeTarget,
    resolveReflectionProbeColorFormat,
} = require('../src/core/render/reflection-probe-target') as typeof import('../src/core/render/reflection-probe-target');

const createdTextures: GPUTextureDescriptor[] = [];
const viewDescriptors: Array<GPUTextureViewDescriptor | undefined> = [];
let nextId = 1;

const fakeDevice = {
    createTexture(desc: GPUTextureDescriptor): GPUTexture {
        createdTextures.push(desc);
        const id = nextId++;
        return {
            createView(viewDesc?: GPUTextureViewDescriptor): GPUTextureView {
                viewDescriptors.push(viewDesc);
                return { id: nextId++, viewDesc } as unknown as GPUTextureView;
            },
            destroy(): void { },
            label: `tex-${id}`,
        } as unknown as GPUTexture;
    },
} as unknown as GPUDevice;

function setupTest(): void {
    createdTextures.length = 0;
    viewDescriptors.length = 0;
    nextId = 1;
    setGPUDeviceProvider(() => fakeDevice);
    GPUTexturePool.instance.clearAll();
}

function teardownTest(): void {
    GPUTexturePool.instance.clearAll();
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

test('ReflectionCubeTexture 创建 6 面可渲染 cube 与完整 mip 链', () => {
    setupTest();
    const texture = new ReflectionCubeTexture('probe-default', { faceSize: 64 });
    try {
        const desc = texture.textureResource.descriptor;
        assert.deepEqual(desc.size, [64, 64, 6]);
        assert.equal(desc.format, TEXTURE_FORMAT.RGBA_16_FLOAT);
        assert.equal(desc.mipLevelCount, 7);
        assert.equal(texture.mipLevelCount, 7);
        assert.equal(texture.faceSize, 64);
        assert.equal(desc.sampleCount, 1);
        const usage = desc.usage as number;
        assert.ok((usage & GPUTextureUsage.TEXTURE_BINDING) !== 0);
        assert.ok((usage & GPUTextureUsage.RENDER_ATTACHMENT) !== 0);
        assert.ok((usage & GPUTextureUsage.COPY_DST) !== 0);

        const cubeView = texture.getView() as unknown as { viewDesc?: GPUTextureViewDescriptor };
        assert.equal(cubeView.viewDesc?.dimension, 'cube');
        assert.equal(cubeView.viewDesc?.arrayLayerCount, 6);

        const faceView = texture.getFaceView(CUBE_FACE.POSITIVE_X, 0) as unknown as {
            viewDesc?: GPUTextureViewDescriptor;
        };
        assert.deepEqual(faceView.viewDesc, {
            dimension: '2d',
            baseMipLevel: 0,
            mipLevelCount: 1,
            baseArrayLayer: 0,
            arrayLayerCount: 1,
        });
        assert.equal(texture.getFaceView(CUBE_FACE.POSITIVE_X, 0), faceView, '面视图应缓存复用');

        const lastView = texture.getFaceView(CUBE_FACE.NEGATIVE_Z, 3) as unknown as {
            viewDesc?: GPUTextureViewDescriptor;
        };
        assert.equal(lastView.viewDesc?.baseArrayLayer, 5);
        assert.equal(lastView.viewDesc?.baseMipLevel, 3);

        assert.throws(() => texture.getFaceView(-1 as CUBE_FACE, 0), /face 非法/);
        assert.throws(() => texture.getFaceView(CUBE_FACE.POSITIVE_X, 7), /mipLevel 非法/);

        const warns = captureWarnings(() => texture.generateMipmap());
        assert.equal(warns.warnings.length, 1);
        assert.ok(warns.warnings[0].includes('忽略 generateMipmap'));
    } finally {
        texture.destroy();
        teardownTest();
    }
});

test('ReflectionCubeTexture 支持显式 mip / 格式与 faceSize 重建', () => {
    setupTest();
    const texture = new ReflectionCubeTexture('probe-explicit', {
        faceSize: 8,
        format: TEXTURE_FORMAT.RGBA_8_UNORM,
        mipLevelCount: 3,
    });
    try {
        assert.equal(texture.format, TEXTURE_FORMAT.RGBA_8_UNORM);
        assert.equal(texture.mipLevelCount, 3);
        assert.equal(texture.textureResource.descriptor.mipLevelCount, 3);

        const beforeResource = texture.textureResource;
        texture.setFaceSize(16);
        assert.equal(texture.faceSize, 16);
        assert.deepEqual(texture.textureResource.descriptor.size, [16, 16, 6]);
        assert.equal(texture.mipLevelCount, 3, '显式 mip 层数在尺寸变化后保留');
        assert.notEqual(texture.textureResource, beforeResource);
        assert.equal(texture.textureResource.descriptor.mipLevelCount, 3);

        const clamped = captureWarnings(() => new ReflectionCubeTexture('probe-clamp', {
            faceSize: 8,
            mipLevelCount: 99,
        }));
        assert.equal(clamped.value.mipLevelCount, 4);
        assert.ok(clamped.warnings.some(w => w.includes('已钳制')));
        clamped.value.destroy();

        assert.throws(
            () => new ReflectionCubeTexture('probe-invalid', { faceSize: 0 }),
            /faceSize 非法/
        );
    } finally {
        texture.destroy();
        teardownTest();
    }
});

test('ReflectionCubeTexture 默认 mip 链随 faceSize 变化，recreate 刷新资源与视图缓存', () => {
    setupTest();
    const texture = new ReflectionCubeTexture('probe-resize', { faceSize: 32 });
    try {
        assert.equal(texture.mipLevelCount, 6);
        const oldView = texture.getFaceView(CUBE_FACE.POSITIVE_X, 0);
        texture.setFaceSize(16);
        assert.deepEqual(texture.textureResource.descriptor.size, [16, 16, 6]);
        assert.equal(texture.mipLevelCount, 5);
        assert.notEqual(texture.getFaceView(CUBE_FACE.POSITIVE_X, 0), oldView, '尺寸变化后视图缓存应失效');

        const before = texture.textureResource;
        const revision = texture.revision;
        texture.recreate();
        assert.notEqual(texture.textureResource, before);
        assert.equal(texture.revision, revision + 1);
        assert.equal(texture.faceSize, 16);
        assert.equal(texture.mipLevelCount, 5);
        assert.ok(texture.getFaceView(CUBE_FACE.POSITIVE_X, 0));
    } finally {
        texture.destroy();
        teardownTest();
    }
});

test('ReflectionProbeTarget 管理颜色 cube、深度附件与格式回退', () => {
    setupTest();
    assert.equal(resolveReflectionProbeColorFormat(undefined, true), TEXTURE_FORMAT.RGBA_16_FLOAT);
    assert.equal(resolveReflectionProbeColorFormat(undefined, false), TEXTURE_FORMAT.RGBA_8_UNORM);
    assert.equal(
        resolveReflectionProbeColorFormat(TEXTURE_FORMAT.RGBA_16_FLOAT, false),
        TEXTURE_FORMAT.RGBA_16_FLOAT
    );

    const target = new ReflectionProbeTarget({ faceSize: 16, hdrSupported: true });
    try {
        assert.equal(target.faceSize, 16);
        assert.equal(target.colorFormat, TEXTURE_FORMAT.RGBA_16_FLOAT);
        assert.equal(target.depthFormat, TEXTURE_FORMAT.DEPTH_24_PLUS_STENCIL_18);
        assert.equal(target.mipLevelCount, 5);
        assert.ok(target.getDepthView());
        assert.deepEqual(target.depthTextureResource?.descriptor.size, [16, 16]);
        assert.equal(target.depthTextureResource?.descriptor.format, TEXTURE_FORMAT.DEPTH_24_PLUS_STENCIL_18);
        assert.ok(target.getFaceView(CUBE_FACE.POSITIVE_Z, 0));

        const oldDepthView = target.getDepthView();
        target.setFaceSize(8);
        assert.equal(target.faceSize, 8);
        assert.equal(target.texture.faceSize, 8);
        assert.equal(target.mipLevelCount, 4);
        assert.deepEqual(target.depthTextureResource?.descriptor.size, [8, 8]);
        assert.notEqual(target.getDepthView(), oldDepthView, '尺寸变化后深度视图应重建');

        const beforeColor = target.texture.textureResource;
        const revision = target.texture.revision;
        target.recreate();
        assert.notEqual(target.texture.textureResource, beforeColor);
        assert.equal(target.texture.revision, revision + 1);
        assert.ok(target.getDepthView());

        target.destroy();
        assert.equal(target.isDestroyed, true);
        assert.equal(target.texture.isDestroyed, true);
        assert.equal(target.getDepthView(), null);
        target.destroy();
    } finally {
        target.destroy();
        teardownTest();
    }
});

test('ReflectionProbeTarget hdrSupported=false 回退 rgba8unorm', () => {
    setupTest();
    const target = new ReflectionProbeTarget({ faceSize: 8, hdrSupported: false });
    try {
        assert.equal(target.colorFormat, TEXTURE_FORMAT.RGBA_8_UNORM);
        assert.equal(target.texture.format, TEXTURE_FORMAT.RGBA_8_UNORM);
        assert.equal(target.mipLevelCount, 4);
    } finally {
        target.destroy();
        teardownTest();
    }
});

let failed = 0;
for (const [name, run] of tests) {
    try {
        run();
        console.log(`  ok - ${name}`);
    } catch (error) {
        failed++;
        console.error(`  FAIL - ${name}`);
        console.error(error);
    }
}

if (failed > 0) {
    console.error(`reflection-cube-texture: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`reflection-cube-texture: ${tests.length} tests passed`);
