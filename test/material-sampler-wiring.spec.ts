/// <reference types="node" />
/**
 * 内置材质采样器接线测试。
 *
 * 覆盖：Basic / Lambert / Standard / Points / Particle 的 group 3 sampler 绑定（17..22）、
 * 缺失贴图回退 DefaultValue.sampler、MaterialExtension 默认 binding 1 与自定义 sampler 兼容，
 * 以及内置着色器预处理无缺失占位符告警。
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
const { MATERIAL_BINDING_SLOT } = require('../src/constant') as typeof import('../src/constant');
const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { ResourceManager } = require('../src/core/resource/resource-manager') as typeof import('../src/core/resource/resource-manager');
const { DefaultValue } = require('../src/default-value') as typeof import('../src/default-value');
const { TextureManager } = require('../src/texture/texture-manager') as typeof import('../src/texture/texture-manager');
const { TextureSamplerCache } = require('../src/texture/sampler-cache') as typeof import('../src/texture/sampler-cache');
const { AbstractMeshMaterial } = require('../src/material/abstract-mesh-material') as typeof import('../src/material/abstract-mesh-material');
const { MeshBasicMaterial } = require('../src/material/mesh-basic-material') as typeof import('../src/material/mesh-basic-material');
const { MeshLambertMaterial } = require('../src/material/mesh-lambert-material') as typeof import('../src/material/mesh-lambert-material');
const { MeshStandardMaterial } = require('../src/material/mesh-standard-material') as typeof import('../src/material/mesh-standard-material');
const { PointsMaterial } = require('../src/material/points-material') as typeof import('../src/material/points-material');
const { ShaderMaterial } = require('../src/material/shader-material') as typeof import('../src/material/shader-material');
const { ParticleMaterial } = require('../src/particle/particle-material') as typeof import('../src/particle/particle-material');

import type { AbstractTexture } from '../src/texture/abstract-texture';
import type { RenderableGeometry } from '../src/geometry/renderable-geometry';

const createdLayouts: GPUBindGroupLayoutDescriptor[] = [];
const createdBindGroups: GPUBindGroupDescriptor[] = [];
let nextMockId = 1;

const fakeDevice = {
    queue: {
        writeBuffer(): void { },
        writeTexture(): void { },
    },
    createSampler(desc: GPUSamplerDescriptor): GPUSampler {
        return { __kind: 'sampler', id: nextMockId++, descriptor: { ...desc } } as unknown as GPUSampler;
    },
    createBuffer(desc: GPUBufferDescriptor): GPUBuffer {
        return {
            __kind: 'buffer',
            id: nextMockId++,
            size: desc.size,
            destroy(): void { },
        } as unknown as GPUBuffer;
    },
    createTexture(desc: GPUTextureDescriptor): GPUTexture {
        return {
            __kind: 'texture',
            id: nextMockId++,
            descriptor: desc,
            createView(viewDesc?: GPUTextureViewDescriptor): GPUTextureView {
                return { __kind: 'view', id: nextMockId++, viewDesc } as unknown as GPUTextureView;
            },
            destroy(): void { },
        } as unknown as GPUTexture;
    },
    createBindGroupLayout(desc: GPUBindGroupLayoutDescriptor): GPUBindGroupLayout {
        const entries = Array.from(desc.entries);
        createdLayouts.push({ ...desc, entries: entries.map(entry => ({ ...entry })) });
        return {
            __kind: 'layout',
            id: nextMockId++,
            entries,
        } as unknown as GPUBindGroupLayout;
    },
    createBindGroup(desc: GPUBindGroupDescriptor): GPUBindGroup {
        const entries = Array.from(desc.entries);
        createdBindGroups.push({
            ...desc,
            entries: entries.map(entry => ({ ...entry })),
        });
        return { __kind: 'bindGroup', id: nextMockId++ } as unknown as GPUBindGroup;
    },
} as unknown as GPUDevice;

interface FakeTextureHandle {
    readonly texture: AbstractTexture;
    readonly view: GPUTextureView;
    readonly sampler: GPUSampler;
}

function makeFakeTexture(name: string): FakeTextureHandle {
    const view = { __kind: 'fakeTextureView', name } as unknown as GPUTextureView;
    const sampler = { __kind: 'fakeTextureSampler', name } as unknown as GPUSampler;
    const texture = {
        name,
        colorSpace: COLOR_SPACE.SRGB,
        mipLevelCount: 1,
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
        getPipelineSignature: () => 'test-geometry',
    } as unknown as RenderableGeometry;
}

function mapBindGroupEntries(desc: GPUBindGroupDescriptor): Map<number, GPUBindingResource> {
    return new Map(Array.from(desc.entries).map(entry => [entry.binding, entry.resource]));
}

function mapLayoutEntries(desc: GPUBindGroupLayoutDescriptor): Map<number, GPUBindGroupLayoutEntry> {
    return new Map(Array.from(desc.entries).map(entry => [entry.binding, entry]));
}

function captureShaderWarnings(material: { getShaderCode(geometry: RenderableGeometry): string }): {
    code: string;
    warnings: string[];
} {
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
    createdLayouts.length = 0;
    createdBindGroups.length = 0;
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

test('MeshBasicMaterial / MeshLambertMaterial 使用 albedo sampler（binding 17）', () => {
    for (const MaterialClass of [MeshBasicMaterial, MeshLambertMaterial]) {
        setupTest();
        const albedo = makeFakeTexture(MaterialClass.name + '_albedo');
        const material = new MaterialClass({ albedoTexture: albedo.texture });
        try {
            material.bindGroup;
            const layout = mapLayoutEntries(createdLayouts[0]);
            const entries = mapBindGroupEntries(createdBindGroups[0]);

            assert.deepEqual(
                Array.from(layout.keys()).sort((a, b) => a - b),
                [0, 1, 2, 17]
            );
            assert.deepEqual(layout.get(17)?.sampler, {});
            assert.equal(entries.get(2), albedo.view);
            assert.equal(entries.get(17), albedo.sampler);
            assert.equal(entries.get(1), DefaultValue.sampler);

            const { code, warnings } = captureShaderWarnings(material);
            assert.equal(warnings.length, 0);
            assert.ok(code.includes('@binding(17) var samplerAlbedo: sampler;'));
            assert.ok(code.includes('textureSample(textureAlbedo, samplerAlbedo'));
            assert.ok(!code.includes('#{'));
        } finally {
            material.destroy();
            teardownTest();
        }
    }
});

test('MeshStandardMaterial 绑定 7 个独立纹理采样器（17..22、24）', () => {
    setupTest();
    const albedo = makeFakeTexture('albedo');
    const normal = makeFakeTexture('normal');
    const mr = makeFakeTexture('mr');
    const ao = makeFakeTexture('ao');
    const reflection = makeFakeTexture('reflection');
    const lightmap = makeFakeTexture('lightmap');
    const emissive = makeFakeTexture('emissive');
    const material = new MeshStandardMaterial({
        albedoTexture: albedo.texture,
        normalTexture: normal.texture,
        metallicRoughnessTexture: mr.texture,
        aoTexture: ao.texture,
        reflectionTexture: reflection.texture,
        lightmapTexture: lightmap.texture,
        emissiveTexture: emissive.texture,
    });
    try {
        material.bindGroup;
        const layout = mapLayoutEntries(createdLayouts[0]);
        const entries = mapBindGroupEntries(createdBindGroups[0]);

        assert.deepEqual(
            Array.from(layout.keys()).sort((a, b) => a - b),
            [0, 1, 2, 3, 4, 5, 6, 7, 17, 18, 19, 20, 21, 22, 23, 24]
        );
        for (let binding = 17; binding <= 22; binding++) {
            assert.deepEqual(layout.get(binding)?.sampler, {});
        }
        assert.deepEqual(layout.get(24)?.sampler, {});
        assert.equal(entries.get(2), albedo.view);
        assert.equal(entries.get(3), normal.view);
        assert.equal(entries.get(4), mr.view);
        assert.equal(entries.get(5), ao.view);
        assert.equal(entries.get(6), reflection.view);
        assert.equal(entries.get(7), lightmap.view);
        assert.equal(entries.get(23), emissive.view);
        assert.equal(entries.get(17), albedo.sampler);
        assert.equal(entries.get(18), normal.sampler);
        assert.equal(entries.get(19), mr.sampler);
        assert.equal(entries.get(20), ao.sampler);
        assert.equal(entries.get(21), reflection.sampler);
        assert.equal(entries.get(22), lightmap.sampler);
        assert.equal(entries.get(24), emissive.sampler);

        const { code, warnings } = captureShaderWarnings(material);
        assert.equal(warnings.length, 0);
        assert.ok(code.includes('@binding(17) var samplerAlbedo: sampler;'));
        assert.ok(code.includes('@binding(18) var samplerNormal: sampler;'));
        assert.ok(code.includes('@binding(19) var samplerMetallicRoughness: sampler;'));
        assert.ok(code.includes('@binding(20) var samplerAO: sampler;'));
        assert.ok(code.includes('@binding(21) var samplerReflection: sampler;'));
        assert.ok(code.includes('@binding(22) var samplerLightmap: sampler;'));
        assert.ok(code.includes('@binding(23) var textureEmissive: texture_2d<f32>;'));
        assert.ok(code.includes('@binding(24) var samplerEmissive: sampler;'));
        assert.ok(code.includes('textureSampleLevel(textureReflection, samplerReflection'));
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('缺失贴图时内置采样器全部回退 DefaultValue.sampler', () => {
    setupTest();
    const material = new MeshStandardMaterial();
    try {
        material.bindGroup;
        const entries = mapBindGroupEntries(createdBindGroups[0]);
        const fallback = DefaultValue.sampler;
        for (let binding = 17; binding <= 22; binding++) {
            assert.equal(entries.get(binding), fallback, `binding ${binding} 应回退默认采样器`);
        }
        assert.equal(entries.get(24), fallback, 'binding 24 应回退默认采样器');
        assert.equal(entries.get(1), fallback);

        const { code, warnings } = captureShaderWarnings(material);
        assert.equal(warnings.length, 0);
        assert.ok(code.includes('@binding(17) var samplerAlbedo: sampler;'));
        assert.ok(code.includes('@binding(22) var samplerLightmap: sampler;'));
        assert.ok(code.includes('@binding(24) var samplerEmissive: sampler;'));
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('PointsMaterial / ParticleMaterial 使用 albedo sampler（binding 17）', () => {
    for (const MaterialClass of [PointsMaterial, ParticleMaterial]) {
        setupTest();
        const albedo = makeFakeTexture(MaterialClass.name + '_albedo');
        const material = new MaterialClass({ albedoTexture: albedo.texture });
        try {
            material.bindGroup;
            const layout = mapLayoutEntries(createdLayouts[0]);
            const entries = mapBindGroupEntries(createdBindGroups[0]);

            assert.deepEqual(
                Array.from(layout.keys()).sort((a, b) => a - b),
                [0, 1, 2, 17]
            );
            assert.deepEqual(layout.get(17)?.sampler, {});
            assert.equal(entries.get(2), albedo.view);
            assert.equal(entries.get(17), albedo.sampler);

            const { code, warnings } = captureShaderWarnings(material);
            assert.equal(warnings.length, 0);
            assert.ok(code.includes('@binding(17) var samplerAlbedo: sampler;'));
            assert.ok(code.includes('textureSample(textureAlbedo, samplerAlbedo'));
        } finally {
            material.destroy();
            teardownTest();
        }
    }
});

test('MaterialExtension 默认 binding 1 与自定义 sampler 契约保持兼容', () => {
    setupTest();
    const albedo = makeFakeTexture('albedo');
    const defaultExtTex = makeFakeTexture('defaultExtTex');
    const customExtTex = makeFakeTexture('customExtTex');
    const material = new MeshBasicMaterial({ albedoTexture: albedo.texture });
    try {
        assert.ok(material.addExtension({
            name: 'defaultSamplerExt',
            textures: {
                detail: { texture: defaultExtTex.texture },
            },
        }));
        assert.ok(material.addExtension({
            name: 'customSamplerExt',
            textures: {
                custom: {
                    texture: customExtTex.texture,
                    sampler: { minFilter: 'nearest', magFilter: 'nearest' },
                },
            },
        }));

        material.bindGroup;
        const layout = mapLayoutEntries(createdLayouts[0]);
        const entries = mapBindGroupEntries(createdBindGroups[0]);

        assert.deepEqual(
            Array.from(layout.keys()).sort((a, b) => a - b),
            [0, 1, 2, 9, 10, 14, 17]
        );
        assert.equal(entries.get(1), DefaultValue.sampler);
        assert.equal(entries.get(9), defaultExtTex.view);
        assert.equal(entries.get(10), customExtTex.view);
        assert.equal(entries.get(17), albedo.sampler);

        const customSampler = entries.get(14);
        assert.ok(customSampler, '自定义采样器应绑定到 13..16 槽位');
        assert.notEqual(customSampler, DefaultValue.sampler);
        assert.notEqual(customSampler, customExtTex.sampler);

        const { code, warnings } = captureShaderWarnings(material);
        assert.equal(warnings.length, 0);
        assert.ok(code.includes('@binding(1) var textureSampler: sampler;'));
        assert.ok(code.includes('@binding(17) var samplerAlbedo: sampler;'));
        assert.ok(code.includes('textureSample(textureAlbedo, samplerAlbedo'));
        assert.ok(!code.includes('#{'));
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('ShaderMaterial 默认 binding 1 与自定义 sampler 契约保持兼容', () => {
    setupTest();
    const defaultTex = makeFakeTexture('shaderDefaultTex');
    const customTex = makeFakeTexture('shaderCustomTex');
    const material = new ShaderMaterial({
        name: 'shader-sampler-compat',
        vertexShader: '@vertex fn vertexMain() -> @builtin(position) vec4f { return vec4f(0.0); }',
        fragmentShader: '@fragment fn fragmentMain() -> @location(0) vec4f { return vec4f(1.0); }',
        textures: {
            defaultTex: { texture: defaultTex.texture },
            customTex: {
                texture: customTex.texture,
                sampler: { minFilter: 'nearest', magFilter: 'nearest' },
            },
        },
    });
    try {
        material.bindGroup;
        const layout = mapLayoutEntries(createdLayouts[0]);
        const entries = mapBindGroupEntries(createdBindGroups[0]);

        // 第二个贴图使用自定义采样器：binding 13 + 1 = 14
        assert.deepEqual(
            Array.from(layout.keys()).sort((a, b) => a - b),
            [0, 1, 9, 10, 14]
        );
        assert.equal(entries.get(1), DefaultValue.sampler);
        assert.equal(entries.get(9), defaultTex.view);
        assert.equal(entries.get(10), customTex.view);

        const customSampler = entries.get(14);
        assert.ok(customSampler, '自定义采样器应绑定到 13..16 槽位');
        assert.notEqual(customSampler, DefaultValue.sampler);
        assert.notEqual(customSampler, customTex.sampler);

        const { code, warnings } = captureShaderWarnings(material);
        assert.equal(warnings.length, 0);
        assert.ok(code.includes('@binding(1) var textureSampler: sampler;'));
        assert.ok(code.includes('@binding(14) var customTexSampler: sampler;'));
        assert.ok(code.includes('@binding(9) var defaultTex: texture_2d<f32>;'));
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('材质槽位常量与内置采样器槽位一致', () => {
    assert.equal(AbstractMeshMaterial.BINDING_SAMPLER_ALBEDO, MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START);
    assert.equal(MeshStandardMaterial.BINDING_SAMPLER_NORMAL, 18);
    assert.equal(MeshStandardMaterial.BINDING_SAMPLER_METALLIC_ROUGHNESS, 19);
    assert.equal(MeshStandardMaterial.BINDING_SAMPLER_AO, 20);
    assert.equal(MeshStandardMaterial.BINDING_SAMPLER_REFLECTION, 21);
    assert.equal(MeshStandardMaterial.BINDING_SAMPLER_LIGHTMAP, 22);
    assert.equal(MeshStandardMaterial.BINDING_TEXTURE_EMISSIVE, 23);
    assert.equal(MeshStandardMaterial.BINDING_SAMPLER_EMISSIVE, 24);
    assert.equal(PointsMaterial.BINDING_SAMPLER_ALBEDO, 17);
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
    console.error(`material-sampler-wiring: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`material-sampler-wiring: ${tests.length} tests passed`);
