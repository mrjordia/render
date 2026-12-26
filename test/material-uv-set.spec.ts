/// <reference types="node" />
/**
 * 材质贴图槽 UV set（UV0 / UV1）测试。
 *
 * 覆盖：UBO uvSetMask 布局与打包、Standard / Basic / Lambert 默认值与 setter、
 * clone / createPassVariant 复制、USE_UV2 define 与 shader uvSetMask 接线。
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
const { MeshStandardMaterial } = require('../src/material/mesh-standard-material') as typeof import('../src/material/mesh-standard-material');
const { MeshBasicMaterial } = require('../src/material/mesh-basic-material') as typeof import('../src/material/mesh-basic-material');
const { MeshLambertMaterial } = require('../src/material/mesh-lambert-material') as typeof import('../src/material/mesh-lambert-material');
const {
    TEXTURE_UBO_UV_SET_MASK_FLOAT_OFFSET,
    buildTextureUvSetMask,
    normalizeTextureUvSet,
    writeTextureUvSetMask,
} = require('../src/material/texture-transform') as typeof import('../src/material/texture-transform');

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

function makeGeometry(hasUv2: boolean): RenderableGeometry {
    return {
        hasTangents: false,
        isSkinned: false,
        isInstanced: false,
        hasInstanceColor: false,
        hasVertexColors: false,
        hasUv2,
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

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

test('uvSetMask 布局、打包与边界校验', () => {
    assert.equal(TEXTURE_UBO_UV_SET_MASK_FLOAT_OFFSET, 121);
    assert.equal(normalizeTextureUvSet(0), 0);
    assert.equal(normalizeTextureUvSet(1), 1);
    assert.equal(normalizeTextureUvSet(2), 0);

    const mask = buildTextureUvSetMask({
        albedo: 1,
        normal: 0,
        metallicRoughness: 1,
        ao: 1,
        lightmap: 0,
        emissive: 1,
    });
    assert.equal(mask, (1 << 0) | (1 << 2) | (1 << 3) | (1 << 5));

    const ubo = new Float32Array(136).fill(7);
    writeTextureUvSetMask(ubo, { albedo: 1, lightmap: 1 });
    assert.equal(ubo[121], (1 << 0) | (1 << 4));
    assert.equal(ubo[120], 7, '不应覆盖 occlusionStrength 所在 float 120');
    assert.equal(ubo[122], 7, '不应覆盖之后保留区');
    assert.throws(() => writeTextureUvSetMask(new Float32Array(121), {}), RangeError);
});

test('Standard 默认 UV set、配置写入与 setter 仅更新 UBO', () => {
    setupTest();
    const material = new MeshStandardMaterial({
        normalUvSet: 1,
        metallicRoughnessUvSet: 1,
        aoUvSet: 1,
        lightmapUvSet: 0,
        emissiveUvSet: 1,
    });
    try {
        material.bindGroup;
        let ubo = getMaterialUbo(material);
        assert.equal(material.albedoUvSet, 0);
        assert.equal(material.normalUvSet, 1);
        assert.equal(material.metallicRoughnessUvSet, 1);
        assert.equal(material.aoUvSet, 1);
        assert.equal(material.lightmapUvSet, 0);
        assert.equal(material.emissiveUvSet, 1);
        const expectedMask = (1 << 1) | (1 << 2) | (1 << 3) | (1 << 5);
        assert.equal(ubo[121], expectedMask);

        const featureKey = material.featureKey;
        const bindGroup = material._bindGroup;
        material.albedoUvSet = 1;
        ubo = getMaterialUbo(material);
        assert.equal(ubo[121], expectedMask | (1 << 0));
        assert.equal(material.featureKey, featureKey, 'UV set 变化不应失效 featureKey');
        assert.equal(material._bindGroup, bindGroup, 'UV set 变化不应失效 BindGroup');

        material.albedoUvSet = 2 as unknown as 0 | 1;
        assert.equal(material.albedoUvSet, 0, '非法 UV set 应回退 UV0');
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('Standard 默认 lightmap 使用 UV1（无配置时 bit4 置位）', () => {
    setupTest();
    const material = new MeshStandardMaterial();
    try {
        material.bindGroup;
        assert.equal(material.lightmapUvSet, 1);
        assert.equal(getMaterialUbo(material)[121], 1 << 4);
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('Basic / Lambert albedo UV set 默认与配置', () => {
    for (const MaterialClass of [MeshBasicMaterial, MeshLambertMaterial]) {
        setupTest();
        const material = new MaterialClass();
        try {
            material.bindGroup;
            assert.equal(material.albedoUvSet, 0);
            assert.equal(getMaterialUbo(material)[121], 0);

            const featureKey = material.featureKey;
            const bindGroup = material._bindGroup;
            material.albedoUvSet = 1;
            assert.equal(material.albedoUvSet, 1);
            assert.equal(getMaterialUbo(material)[121], 1);
            assert.equal(material.featureKey, featureKey);
            assert.equal(material._bindGroup, bindGroup);

            material.albedoUvSet = 2 as unknown as 0 | 1;
            assert.equal(material.albedoUvSet, 0);
        } finally {
            material.destroy();
            teardownTest();
        }
    }
});

test('clone / createPassVariant 复制 UV set 配置', () => {
    setupTest();
    const material = new MeshStandardMaterial({
        albedoUvSet: 1,
        normalUvSet: 1,
        metallicRoughnessUvSet: 1,
        aoUvSet: 1,
        lightmapUvSet: 0,
        emissiveUvSet: 1,
    });
    const clone = material.clone();
    const variant = material.createPassVariant({
        side: MESH_MATERIAL_SIDE.BACK,
    }) as InstanceType<typeof MeshStandardMaterial>;
    try {
        const expectedMask = (1 << 0) | (1 << 1) | (1 << 2) | (1 << 3) | (1 << 5);
        clone.bindGroup;
        variant.bindGroup;
        for (const copy of [clone, variant]) {
            assert.equal(copy.albedoUvSet, 1);
            assert.equal(copy.normalUvSet, 1);
            assert.equal(copy.metallicRoughnessUvSet, 1);
            assert.equal(copy.aoUvSet, 1);
            assert.equal(copy.lightmapUvSet, 0);
            assert.equal(copy.emissiveUvSet, 1);
            assert.equal(getMaterialUbo(copy)[121], expectedMask);
        }
    } finally {
        variant.destroy();
        clone.destroy();
        material.destroy();
        teardownTest();
    }
});

test('USE_UV2 define 与 shader uvSetMask 接线', () => {
    for (const MaterialClass of [MeshStandardMaterial, MeshBasicMaterial, MeshLambertMaterial]) {
        setupTest();
        const material = new MaterialClass({ albedoUvSet: 1 });
        try {
            const withoutUv2 = material.getShaderDefines(makeGeometry(false));
            const withUv2 = material.getShaderDefines(makeGeometry(true));
            assert.ok(!withoutUv2.includes('USE_UV2'), `${MaterialClass.name} 无 uv2 不应定义 USE_UV2`);
            assert.ok(withUv2.includes('USE_UV2'), `${MaterialClass.name} 有 uv2 应定义 USE_UV2`);

            const { code, warnings } = captureShaderWarnings(material, makeGeometry(true));
            assert.ok(code.includes('selectUvSet'), `${MaterialClass.name} shader 应调用 selectUvSet`);
            assert.ok(code.includes('uvSetMask'), `${MaterialClass.name} shader 应读取 ubo.uvSetMask`);
            assert.ok(!warnings.some(w => w.includes('占位符')), `${MaterialClass.name} shader 不应有缺失占位符告警`);
        } finally {
            material.destroy();
            teardownTest();
        }
    }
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
        console.error(`material-uv-set: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }

    console.log(`material-uv-set: ${tests.length} tests passed`);
})();
