/// <reference types="node" />
/**
 * 内置网格材质 alphaTest / albedo 贴图 alpha 测试。
 *
 * 覆盖：Basic / Lambert / Standard 的 alphaTest UBO 写入、setter 失效语义、
 * clone / createPassVariant 复制、相关 define 与 fragment shader discard / opaque alpha 输出。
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
const { MATERIAL_UBO_ALPHA_TEST_FLOAT_OFFSET } = require('../src/material/clip-plane') as typeof import('../src/material/clip-plane');
const { MeshBasicMaterial } = require('../src/material/mesh-basic-material') as typeof import('../src/material/mesh-basic-material');
const { MeshLambertMaterial } = require('../src/material/mesh-lambert-material') as typeof import('../src/material/mesh-lambert-material');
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
        colorSpace: COLOR_SPACE.SRGB,
        mipLevelCount: 1,
        uvOffset: [0, 0],
        uvScale: [1, 1],
        uvRotation: 0,
        getView: () => view,
        getSampler: () => sampler,
        destroy: () => { },
    } as unknown as AbstractTexture;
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

const materialClasses = [MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial] as const;

test('Basic / Lambert / Standard：alphaTest 写入 UBO float 78，setter 按开关失效 featureKey', () => {
    for (const MaterialClass of materialClasses) {
        setupTest();
        const texture = makeFakeTexture(`${MaterialClass.name}_albedo`);
        const material = new MaterialClass({
            albedoTexture: texture,
            alphaTest: 0.25,
        });
        try {
            material.bindGroup;
            expectAlphaTestUbo(material, 0.25, MaterialClass.name);
            assert.ok(material.featureKey.includes(':at:1'), `${MaterialClass.name} 应包含 alphaTest 开关特征`);
            assert.ok(material.featureKey.includes(':ta:0'), `${MaterialClass.name} 应包含 transparent 特征`);

            const bindGroup = material._bindGroup;
            const enabledKey = material.featureKey;

            material.alphaTest = 0.5;
            expectAlphaTestUbo(material, 0.5, `${MaterialClass.name} 修改阈值`);
            assert.equal(material.featureKey, enabledKey, '仅阈值变化不应失效 featureKey');
            assert.equal(material._bindGroup, bindGroup, '仅阈值变化不应失效 BindGroup');

            material.alphaTest = 0;
            expectAlphaTestUbo(material, 0, `${MaterialClass.name} 关闭 alphaTest`);
            assert.notEqual(material.featureKey, enabledKey, '0 <-> 非 0 切换应失效 featureKey');
            assert.ok(material.featureKey.includes(':at:0'));

            material.alphaTest = 2;
            expectAlphaTestUbo(material, 1, `${MaterialClass.name} 阈值钳制上限`);
            material.alphaTest = -1;
            expectAlphaTestUbo(material, 0, `${MaterialClass.name} 阈值钳制下限`);
            material.alphaTest = Number.NaN;
            expectAlphaTestUbo(material, 0, `${MaterialClass.name} 非有限阈值回退 0`);
        } finally {
            material.destroy();
            teardownTest();
        }
    }
});

test('clone / createPassVariant 复制 alphaTest', () => {
    for (const MaterialClass of materialClasses) {
        setupTest();
        const texture = makeFakeTexture(`${MaterialClass.name}_albedo`);
        const material = new MaterialClass({
            albedoTexture: texture,
            alphaTest: 0.4,
            transparent: false,
        });
        const clone = material.clone();
        const variant = material.createPassVariant({
            side: MESH_MATERIAL_SIDE.BACK,
        }) as unknown as { alphaTest: number; destroy(): void };
        try {
            assert.equal(clone.alphaTest, 0.4);
            assert.equal(variant.alphaTest, 0.4);
            clone.alphaTest = 0.7;
            assert.equal(material.alphaTest, 0.4, '克隆修改不应影响原材质');
            assert.equal(variant.alphaTest, 0.4, '克隆修改不应影响带变体');
        } finally {
            variant.destroy();
            clone.destroy();
            material.destroy();
            teardownTest();
        }
    }
});

test('shader defines / WGSL：alphaTest 开启、transparent 与默认不透明语义', () => {
    for (const MaterialClass of materialClasses) {
        setupTest();
        const texture = makeFakeTexture(`${MaterialClass.name}_albedo`);

        const opaque = new MaterialClass({
            albedoTexture: texture,
            alphaTest: 0.5,
            transparent: false,
        });
        try {
            const defines = opaque.getShaderDefines(makeGeometry());
            assert.ok(defines.includes('USE_ALBEDO_ALPHA'), `${MaterialClass.name} 应启用 USE_ALBEDO_ALPHA`);
            assert.ok(defines.includes('USE_ALPHA_TEST'), `${MaterialClass.name} 应启用 USE_ALPHA_TEST`);
            assert.ok(
                defines.includes('ALPHA_TEST_OPAQUE_OUTPUT'),
                `${MaterialClass.name} 非透明 cutout 应强制输出 alpha 1`
            );
            const { code, warnings } = captureShaderWarnings(opaque);
            assert.equal(warnings.length, 0);
            assert.ok(code.includes('ubo.alphaTest'));
            assert.ok(code.includes('discard'));
            assert.ok(code.includes('finalAlpha = 1.0;'));
            assert.ok(
                code.includes('finalAlpha *= albedoTexSample.a;') || code.includes('finalAlpha *= texSample.a;'),
                `${MaterialClass.name} 应乘入 albedo 贴图 alpha`
            );
        } finally {
            opaque.destroy();
            teardownTest();
        }

        setupTest();
        const transparent = new MaterialClass({
            albedoTexture: texture,
            alphaTest: 0.5,
            transparent: true,
        });
        try {
            const defines = transparent.getShaderDefines(makeGeometry());
            assert.ok(defines.includes('USE_ALBEDO_ALPHA'));
            assert.ok(defines.includes('USE_ALPHA_TEST'));
            assert.ok(
                !defines.includes('ALPHA_TEST_OPAQUE_OUTPUT'),
                `${MaterialClass.name} transparent 材质不应强制输出 alpha 1`
            );
            const { code, warnings } = captureShaderWarnings(transparent);
            assert.equal(warnings.length, 0);
            assert.ok(code.includes('ubo.alphaTest'));
            assert.ok(!code.includes('finalAlpha = 1.0;'));
        } finally {
            transparent.destroy();
            teardownTest();
        }

        setupTest();
        const defaultMaterial = new MaterialClass({ albedoTexture: texture });
        try {
            const defines = defaultMaterial.getShaderDefines(makeGeometry());
            assert.ok(!defines.includes('USE_ALBEDO_ALPHA'), `${MaterialClass.name} 默认不读取贴图 alpha`);
            assert.ok(!defines.includes('USE_ALPHA_TEST'));
            assert.ok(!defines.includes('ALPHA_TEST_OPAQUE_OUTPUT'));
        } finally {
            defaultMaterial.destroy();
            teardownTest();
        }

        setupTest();
        const blendOnly = new MaterialClass({ albedoTexture: texture, opacity: 0.5 });
        try {
            const defines = blendOnly.getShaderDefines(makeGeometry());
            assert.ok(defines.includes('USE_ALBEDO_ALPHA'), `${MaterialClass.name} transparent 应读取贴图 alpha`);
            assert.ok(!defines.includes('USE_ALPHA_TEST'));
            assert.ok(!defines.includes('ALPHA_TEST_OPAQUE_OUTPUT'));
        } finally {
            blendOnly.destroy();
            teardownTest();
        }
    }
});

function expectAlphaTestUbo(
    material: { uniformBufferRes?: { sourceData?: ArrayBufferView } | null },
    expected: number,
    message: string,
): void {
    const ubo = getMaterialUbo(material);
    const actual = ubo[MATERIAL_UBO_ALPHA_TEST_FLOAT_OFFSET];
    assert.ok(
        Math.abs(actual - expected) < 1e-6,
        `${message}：alphaTest 期望 ${expected}，实际 ${actual}`
    );
}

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
    console.error(`material-alpha-test: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`material-alpha-test: ${tests.length} tests passed`);
