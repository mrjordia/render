/// <reference types="node" />
/**
 * MeshStandardMaterial normalScale / occlusionStrength 测试。
 *
 * 覆盖：配置与默认值、UBO 偏移（float 79 / 120）、setter 仅更新 UBO、
 * clone / createPassVariant 复制，以及 standard fragment shader 中的法线缩放与 AO 强度使用。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

// ts-node 不经过 webpack 的 .wgsl raw loader，先安装最小 require hook
const requireExtensions = require.extensions as unknown as Record<
    string,
    (module: { exports: unknown }, filename: string) => void
>;
requireExtensions['.wgsl'] = (module, filename) => {
    module.exports = readFileSync(filename, 'utf8');
};

const g = globalThis as unknown as Record<string, unknown>;
g.GPUShaderStage = { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
g.GPUTextureUsage = {
    COPY_SRC: 1,
    COPY_DST: 2,
    TEXTURE_BINDING: 4,
    STORAGE_BINDING: 8,
    RENDER_ATTACHMENT: 16,
};
g.GPUBufferUsage = {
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

const { COLOR_SPACE } = require('../src/color/color-space') as typeof import('../src/color/color-space');
const { MESH_MATERIAL_SIDE } = require('../src/constant') as typeof import('../src/constant');
const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { ResourceManager } = require('../src/core/resource/resource-manager') as typeof import('../src/core/resource/resource-manager');
const { DefaultValue } = require('../src/default-value') as typeof import('../src/default-value');
const { TextureManager } = require('../src/texture/texture-manager') as typeof import('../src/texture/texture-manager');
const { TextureSamplerCache } = require('../src/texture/sampler-cache') as typeof import('../src/texture/sampler-cache');
const {
    MATERIAL_UBO_NORMAL_SCALE_FLOAT_OFFSET,
    MATERIAL_UBO_OCCLUSION_STRENGTH_FLOAT_OFFSET,
} = require('../src/material/clip-plane') as typeof import('../src/material/clip-plane');
const { MeshStandardMaterial } = require('../src/material/mesh-standard-material') as typeof import('../src/material/mesh-standard-material');

import type { AbstractTexture } from '../src/texture/abstract-texture';
import type { RenderableGeometry } from '../src/geometry/renderable-geometry';

let nextMockId = 1;

const fakeDevice = {
    queue: {
        writeBuffer(): void { },
        writeTexture(): void { },
    },
    createSampler(): GPUSampler {
        return { id: nextMockId++ } as unknown as GPUSampler;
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
                return { id: nextMockId++ } as unknown as GPUTextureView;
            },
            destroy(): void { },
        } as unknown as GPUTexture;
    },
    createBindGroupLayout(): GPUBindGroupLayout {
        return { id: nextMockId++ } as unknown as GPUBindGroupLayout;
    },
    createBindGroup(): GPUBindGroup {
        return { id: nextMockId++ } as unknown as GPUBindGroup;
    },
} as unknown as GPUDevice;

function makeFakeTexture(name: string): AbstractTexture {
    const view = { kind: 'view', name } as unknown as GPUTextureView;
    const sampler = { kind: 'sampler', name } as unknown as GPUSampler;
    return {
        name,
        colorSpace: COLOR_SPACE.LINEAR_SRGB,
        mipLevelCount: 1,
        uvOffset: [0, 0],
        uvScale: [1, 1],
        uvRotation: 0,
        getView: () => view,
        getSampler: () => sampler,
        destroy: () => { },
    } as unknown as AbstractTexture;
}

function makeGeometry(hasTangents = false): RenderableGeometry {
    return {
        hasTangents,
        isSkinned: false,
        isInstanced: false,
        hasInstanceColor: false,
        hasVertexColors: false,
        hasUv2: false,
        instanceColorSpace: COLOR_SPACE.SRGB,
    } as unknown as RenderableGeometry;
}

function getMaterialUbo(material: {
    uniformBufferRes?: { sourceData?: ArrayBufferView } | null;
}): Float32Array {
    const source = material.uniformBufferRes?.sourceData;
    assert.ok(source instanceof Float32Array, '材质 UBO 应保存完整 Float32Array 数据源');
    assert.equal(source.length, 136);
    return source;
}

function captureShaderWarnings(
    material: { getShaderCode(geometry: RenderableGeometry): string },
    geometry: RenderableGeometry,
): { code: string; warnings: string[] } {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    try {
        return {
            code: material.getShaderCode(geometry),
            warnings,
        };
    } finally {
        console.warn = originalWarn;
    }
}

function setupTest(): void {
    nextMockId = 1;
    setGPUDeviceProvider(() => fakeDevice);
}

function teardownTest(): void {
    DefaultValue.destroy();
    TextureManager.instance.destroy();
    TextureSamplerCache.instance.clear();
    const originalLog = console.log;
    console.log = () => { };
    try {
        ResourceManager.instance.releaseAll();
    } finally {
        console.log = originalLog;
    }
    setGPUDeviceProvider(null);
}

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('normalScale / occlusionStrength：默认值、UBO 写入与 setter 仅更新 UBO', () => {
    setupTest();
    const material = new MeshStandardMaterial();
    try {
        material.bindGroup;
        let ubo = getMaterialUbo(material);
        assert.equal(ubo[MATERIAL_UBO_NORMAL_SCALE_FLOAT_OFFSET], 1);
        assert.equal(ubo[MATERIAL_UBO_OCCLUSION_STRENGTH_FLOAT_OFFSET], 1);

        const featureKey = material.featureKey;
        const bindGroup = material._bindGroup;

        material.normalScale = 0.5;
        material.occlusionStrength = 0.25;
        ubo = getMaterialUbo(material);
        assert.equal(material.normalScale, 0.5);
        assert.equal(material.occlusionStrength, 0.25);
        assert.equal(ubo[MATERIAL_UBO_NORMAL_SCALE_FLOAT_OFFSET], 0.5);
        assert.equal(ubo[MATERIAL_UBO_OCCLUSION_STRENGTH_FLOAT_OFFSET], 0.25);
        assert.equal(material.featureKey, featureKey, '数值变化不应失效 featureKey');
        assert.equal(material._bindGroup, bindGroup, '数值变化不应失效 BindGroup');

        material.normalScale = 0;
        assert.equal(material.normalScale, 0, 'normalScale=0 应保留');
        material.normalScale = Number.NaN;
        assert.equal(material.normalScale, 1, 'normalScale 非有限值回退 1');
        assert.equal(getMaterialUbo(material)[MATERIAL_UBO_NORMAL_SCALE_FLOAT_OFFSET], 1);

        material.occlusionStrength = 2;
        assert.equal(material.occlusionStrength, 1, 'occlusionStrength 钳制上限 1');
        material.occlusionStrength = -1;
        assert.equal(material.occlusionStrength, 0, 'occlusionStrength 钳制下限 0');
        material.occlusionStrength = Number.NaN;
        assert.equal(material.occlusionStrength, 1, 'occlusionStrength 非有限值回退 1');
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('clone / createPassVariant 复制 normalScale / occlusionStrength', () => {
    setupTest();
    const material = new MeshStandardMaterial({
        normalScale: 0.3,
        occlusionStrength: 0.4,
    });
    const clone = material.clone();
    const variant = material.createPassVariant({
        side: MESH_MATERIAL_SIDE.BACK,
    }) as unknown as InstanceType<typeof MeshStandardMaterial>;
    try {
        assert.equal(clone.normalScale, 0.3);
        assert.equal(clone.occlusionStrength, 0.4);
        assert.equal(variant.normalScale, 0.3);
        assert.equal(variant.occlusionStrength, 0.4);

        clone.normalScale = 0.8;
        clone.occlusionStrength = 0.9;
        assert.equal(material.normalScale, 0.3, '克隆修改不应影响原材质 normalScale');
        assert.equal(material.occlusionStrength, 0.4, '克隆修改不应影响原材质 occlusionStrength');
        assert.equal(variant.normalScale, 0.3);
        assert.equal(variant.occlusionStrength, 0.4);
    } finally {
        variant.destroy();
        clone.destroy();
        material.destroy();
        teardownTest();
    }
});

test('standard fragment shader 使用 normalScale / occlusionStrength 且无占位符告警', () => {
    setupTest();
    const normal = makeFakeTexture('normal');
    const ao = makeFakeTexture('ao');
    const material = new MeshStandardMaterial({
        normalTexture: normal,
        aoTexture: ao,
        normalScale: 0.5,
        occlusionStrength: 0.25,
    });
    try {
        const defines = material.getShaderDefines(makeGeometry(true));
        assert.ok(defines.includes('USE_TANGENT'));
        assert.ok(defines.includes('HAS_NORMAL_MAP'));
        assert.ok(defines.includes('HAS_AO_MAP'));

        const { code, warnings } = captureShaderWarnings(material, makeGeometry(true));
        assert.equal(warnings.length, 0);
        assert.ok(code.includes('tangentNormal = vec3f(tangentNormal.xy * ubo.normalScale, tangentNormal.z);'));
        assert.ok(code.includes('ao = mix(1.0, aoSample, ubo.occlusionStrength);'));
        assert.ok(!code.includes('#{'));
    } finally {
        material.destroy();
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
    console.error(`material-standard-params: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`material-standard-params: ${tests.length} tests passed`);
