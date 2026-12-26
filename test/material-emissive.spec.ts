/// <reference types="node" />
/**
 * MeshStandardMaterial emissive 通路测试。
 *
 * 覆盖：emissiveColor / emissiveIntensity / emissiveUvTransform 的 UBO 写入与 setter 语义、
 * emissiveTexture 的绑定 23/24 与缺失回退、featureKey / define、clone / createPassVariant 复制，
 * 以及 standard fragment shader 的 emissive 采样与合成位置。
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
const { Color3 } = require('../src/math/color3') as typeof import('../src/math/color3');
const { MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET } = require('../src/material/clip-plane') as typeof import('../src/material/clip-plane');
const {
    TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET,
    TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET,
} = require('../src/material/texture-transform') as typeof import('../src/material/texture-transform');
const { MeshStandardMaterial } = require('../src/material/mesh-standard-material') as typeof import('../src/material/mesh-standard-material');

import type { AbstractTexture } from '../src/texture/abstract-texture';
import type { RenderableGeometry } from '../src/geometry/renderable-geometry';
import type { TextureUvTransform } from '../src/material/texture-transform';

interface FakeTextureHandle {
    readonly texture: AbstractTexture;
    readonly view: GPUTextureView;
    readonly sampler: GPUSampler;
}

let nextMockId = 1;
const createdLayouts: GPUBindGroupLayoutDescriptor[] = [];
const createdBindGroups: GPUBindGroupDescriptor[] = [];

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
    createBindGroupLayout(desc: GPUBindGroupLayoutDescriptor): GPUBindGroupLayout {
        const entries = Array.from(desc.entries);
        createdLayouts.push({ ...desc, entries: entries.map(entry => ({ ...entry })) });
        return { id: nextMockId++, entries } as unknown as GPUBindGroupLayout;
    },
    createBindGroup(desc: GPUBindGroupDescriptor): GPUBindGroup {
        const entries = Array.from(desc.entries);
        createdBindGroups.push({ ...desc, entries: entries.map(entry => ({ ...entry })) });
        return { id: nextMockId++ } as unknown as GPUBindGroup;
    },
} as unknown as GPUDevice;

function makeFakeTexture(name: string, colorSpace: string = COLOR_SPACE.SRGB): FakeTextureHandle {
    const view = { kind: 'view', name } as unknown as GPUTextureView;
    const sampler = { kind: 'sampler', name } as unknown as GPUSampler;
    const texture = {
        name,
        colorSpace,
        mipLevelCount: 1,
        uvOffset: [0, 0],
        uvScale: [1, 1],
        uvRotation: 0,
        getView: () => view,
        getSampler: () => sampler,
        destroy: () => { },
    } as unknown as AbstractTexture;
    return { texture, view, sampler };
}

function makeGeometry(): RenderableGeometry {
    return {
        hasTangents: false,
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

function latestBindGroupEntries(): Map<number, GPUBindingResource> {
    const desc = createdBindGroups[createdBindGroups.length - 1];
    assert.ok(desc, '应已创建 BindGroup');
    return new Map(Array.from(desc.entries).map(entry => [entry.binding, entry.resource]));
}

function latestLayoutEntries(): Map<number, GPUBindGroupLayoutEntry> {
    const desc = createdLayouts[createdLayouts.length - 1];
    assert.ok(desc, '应已创建 BindGroupLayout');
    return new Map(Array.from(desc.entries).map(entry => [entry.binding, entry]));
}

function captureShaderWarnings(
    material: { getShaderCode(geometry: RenderableGeometry): string },
): { code: string; warnings: string[] } {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    try {
        return {
            code: material.getShaderCode(makeGeometry()),
            warnings,
        };
    } finally {
        console.warn = originalWarn;
    }
}

function setupTest(): void {
    nextMockId = 1;
    createdLayouts.length = 0;
    createdBindGroups.length = 0;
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

test('emissiveColor / emissiveIntensity / emissiveUvTransform 写入 UBO 且 setter 不失效管线', () => {
    setupTest();
    const material = new MeshStandardMaterial({
        emissiveColor: new Color3(0.2, 0.4, 0.6),
        emissiveIntensity: 2,
    });
    try {
        material.bindGroup;
        let ubo = getMaterialUbo(material);
        assert.ok(Math.abs(ubo[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET] - 0.2) < 1e-6);
        assert.ok(Math.abs(ubo[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 1] - 0.4) < 1e-6);
        assert.ok(Math.abs(ubo[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 2] - 0.6) < 1e-6);
        assert.equal(ubo[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 3], 2);

        const featureKey = material.featureKey;
        const bindGroup = material._bindGroup;

        const inputColor = new Color3(0.1, 0.3, 0.5);
        material.emissiveColor = inputColor;
        inputColor.r = 9;
        ubo = getMaterialUbo(material);
        assert.ok(Math.abs(ubo[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET] - 0.1) < 1e-6);
        assert.ok(Math.abs(ubo[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 1] - 0.3) < 1e-6);
        assert.ok(Math.abs(ubo[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 2] - 0.5) < 1e-6);

        material.emissiveIntensity = 3.5;
        assert.ok(Math.abs(getMaterialUbo(material)[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 3] - 3.5) < 1e-6);
        material.emissiveIntensity = -1;
        assert.equal(material.emissiveIntensity, 0, 'emissiveIntensity 不应为负');
        material.emissiveIntensity = Number.NaN;
        assert.equal(material.emissiveIntensity, 1, 'emissiveIntensity 非有限值回退 1');
        assert.equal(material.featureKey, featureKey, 'emissive 数值变化不应失效 featureKey');
        assert.equal(material._bindGroup, bindGroup, 'emissive 数值变化不应失效 BindGroup');

        const transform: TextureUvTransform = {
            scale: [2, 2],
            rotation: Math.PI / 2,
            offset: [0.25, 0.5],
        };
        material.emissiveUvTransform = transform;
        ubo = getMaterialUbo(material);
        assert.ok(Math.abs(ubo[TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET] - 0) < 1e-6);
        assert.ok(Math.abs(ubo[TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET + 1] + 2) < 1e-6);
        assert.ok(Math.abs(ubo[TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET + 2] - 2) < 1e-6);
        assert.ok(Math.abs(ubo[TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET + 3] - 0) < 1e-6);
        assert.ok(Math.abs(ubo[TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET] - 0.25) < 1e-6);
        assert.ok(Math.abs(ubo[TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET + 1] - 0.5) < 1e-6);
        assert.equal(material.featureKey, featureKey, 'emissiveUvTransform 不应失效 featureKey');
        assert.equal(material._bindGroup, bindGroup, 'emissiveUvTransform 不应失效 BindGroup');
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('emissiveTexture：绑定 23/24、缺失回退、featureKey 与 define', () => {
    setupTest();
    const material = new MeshStandardMaterial();
    try {
        material.bindGroup;
        const emptyEntries = latestBindGroupEntries();
        const emptyLayout = latestLayoutEntries();
        assert.ok(emptyLayout.has(23), 'Standard 布局应包含 emissive 贴图槽 23');
        assert.ok(emptyLayout.has(24), 'Standard 布局应包含 emissive 采样器槽 24');
        assert.ok(emptyEntries.get(23), '缺失 emissive 贴图时应绑定兜底贴图视图');
        assert.equal(emptyEntries.get(24), DefaultValue.sampler);

        const defaultDefines = material.getShaderDefines(makeGeometry());
        assert.ok(!defaultDefines.includes('HAS_EMISSIVE_MAP'));
        assert.ok(!defaultDefines.includes('DECODE_EMISSIVE_SRGB'));

        const keyBefore = material.featureKey;
        const bindGroupBefore = material._bindGroup;
        const srgb = makeFakeTexture('emissiveSrgb', COLOR_SPACE.SRGB);
        material.emissiveTexture = srgb.texture;
        assert.notEqual(material.featureKey, keyBefore, 'emissiveTexture 变化应失效 featureKey');
        assert.notEqual(material._bindGroup, bindGroupBefore, 'emissiveTexture 变化应失效 BindGroup');

        material.bindGroup;
        const entries = latestBindGroupEntries();
        assert.equal(entries.get(23), srgb.view);
        assert.equal(entries.get(24), srgb.sampler);

        const defines = material.getShaderDefines(makeGeometry());
        assert.ok(defines.includes('HAS_EMISSIVE_MAP'));
        assert.ok(defines.includes('DECODE_EMISSIVE_SRGB'));

        const { code, warnings } = captureShaderWarnings(material);
        assert.equal(warnings.length, 0);
        assert.ok(code.includes('var emissive = ubo.emissive.rgb * ubo.emissive.a;'));
        assert.ok(code.includes('applyUvTransform(emissiveBaseUv, ubo.emissiveUvTransformA, ubo.emissiveUvTransformB)'));
        assert.ok(code.includes('textureSample(textureEmissive, samplerEmissive, emissiveUv)'));
        assert.ok(code.includes('emissive *= emissiveTex;'));
        assert.ok(code.includes('color += emissive;'));

        const linear = makeFakeTexture('emissiveLinear', COLOR_SPACE.LINEAR_SRGB);
        material.emissiveTexture = linear.texture;
        const linearDefines = material.getShaderDefines(makeGeometry());
        assert.ok(linearDefines.includes('HAS_EMISSIVE_MAP'));
        assert.ok(!linearDefines.includes('DECODE_EMISSIVE_SRGB'));

        material.emissiveTexture = null;
        material.bindGroup;
        const clearedEntries = latestBindGroupEntries();
        assert.ok(clearedEntries.get(23), '清除 emissive 贴图后应回退兜底贴图视图');
        assert.equal(clearedEntries.get(24), DefaultValue.sampler);
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('clone / createPassVariant 复制 emissive 状态', () => {
    setupTest();
    const emissive = makeFakeTexture('emissive');
    const material = new MeshStandardMaterial({
        emissiveTexture: emissive.texture,
        emissiveColor: new Color3(0.2, 0.3, 0.4),
        emissiveIntensity: 2,
        emissiveUvTransform: { offset: [0.1, 0.2], scale: [2, 2] },
    });
    const clone = material.clone();
    const variant = material.createPassVariant({
        side: MESH_MATERIAL_SIDE.BACK,
    }) as unknown as InstanceType<typeof MeshStandardMaterial>;
    try {
        for (const target of [clone, variant]) {
            assert.equal(target.emissiveTexture, emissive.texture);
            assert.equal(target.emissiveIntensity, 2);
            assert.ok(Math.abs(target.emissiveColor.r - 0.2) < 1e-6);
            assert.ok(Math.abs(target.emissiveColor.g - 0.3) < 1e-6);
            assert.ok(Math.abs(target.emissiveColor.b - 0.4) < 1e-6);
            assert.deepEqual(target.emissiveUvTransform, { offset: [0.1, 0.2], scale: [2, 2] });
        }

        clone.emissiveColor = new Color3(0.9, 0.9, 0.9);
        assert.ok(Math.abs(material.emissiveColor.r - 0.2) < 1e-6, '克隆修改不应影响原材质颜色');
        assert.ok(Math.abs(variant.emissiveColor.r - 0.2) < 1e-6);
    } finally {
        variant.destroy();
        clone.destroy();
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
    console.error(`material-emissive: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`material-emissive: ${tests.length} tests passed`);
