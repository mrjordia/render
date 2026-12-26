/// <reference types="node" />
/**
 * 材质 UV 变换接入测试。
 *
 * 覆盖：Basic / Lambert / Standard / Points / Particle 的 UBO 打包与槽位映射、
 * 纹理默认值与材质 override 优先级、setter 仅更新 UBO、clone / createPassVariant 复制、
 * 以及 fragment shader 中各贴图槽的 UV 变换调用。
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
const { POINT_SIZE_MODE, MESH_MATERIAL_SIDE } = require('../src/constant') as typeof import('../src/constant');
const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { ResourceManager } = require('../src/core/resource/resource-manager') as typeof import('../src/core/resource/resource-manager');
const { DefaultValue } = require('../src/default-value') as typeof import('../src/default-value');
const { TextureManager } = require('../src/texture/texture-manager') as typeof import('../src/texture/texture-manager');
const { TextureSamplerCache } = require('../src/texture/sampler-cache') as typeof import('../src/texture/sampler-cache');
const { MeshBasicMaterial } = require('../src/material/mesh-basic-material') as typeof import('../src/material/mesh-basic-material');
const { MeshLambertMaterial } = require('../src/material/mesh-lambert-material') as typeof import('../src/material/mesh-lambert-material');
const { MeshStandardMaterial } = require('../src/material/mesh-standard-material') as typeof import('../src/material/mesh-standard-material');
const { PointsMaterial } = require('../src/material/points-material') as typeof import('../src/material/points-material');
const { ParticleMaterial } = require('../src/particle/particle-material') as typeof import('../src/particle/particle-material');
const {
    TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET,
    TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET,
    TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET,
    TEXTURE_UBO_TRANSFORM_B_FLOAT_OFFSET,
    TEXTURE_UV_SLOT,
    TEXTURE_UV_SLOT_COUNT,
    createTextureUvTransformMatrix,
    resolveMaterialTextureUvTransform,
} = require('../src/material/texture-transform') as typeof import('../src/material/texture-transform');

import type { AbstractTexture } from '../src/texture/abstract-texture';
import type { RenderableGeometry } from '../src/geometry/renderable-geometry';
import type { TextureUvTransform } from '../src/material/texture-transform';

interface FakeTextureHandle {
    readonly texture: AbstractTexture;
    readonly view: GPUTextureView;
    readonly sampler: GPUSampler;
}

let nextMockId = 1;

const fakeDevice = {
    queue: {
        writeBuffer(): void { },
        writeTexture(): void { },
    },
    createSampler(): GPUSampler {
        return { __kind: 'sampler', id: nextMockId++ } as unknown as GPUSampler;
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
                return { __kind: 'view', id: nextMockId++ } as unknown as GPUTextureView;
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

function makeFakeTexture(
    name: string,
    uv: {
        offset?: [number, number];
        scale?: [number, number];
        rotation?: number;
    } = {},
): FakeTextureHandle {
    const view = { __kind: 'view', name } as unknown as GPUTextureView;
    const sampler = { __kind: 'sampler', name } as unknown as GPUSampler;
    const texture = {
        name,
        colorSpace: COLOR_SPACE.SRGB,
        mipLevelCount: 1,
        uvOffset: uv.offset ?? [0, 0],
        uvScale: uv.scale ?? [1, 1],
        uvRotation: uv.rotation ?? 0,
        getView: () => view,
        getSampler: () => sampler,
        destroy: () => { },
    } as unknown as AbstractTexture;
    return { texture, view, sampler };
}

function makeGeometry(overrides: Partial<Record<string, unknown>> = {}): RenderableGeometry {
    return {
        hasTangents: false,
        isSkinned: false,
        isInstanced: false,
        hasInstanceColor: false,
        hasVertexColors: false,
        hasUv2: false,
        instanceColorSpace: COLOR_SPACE.SRGB,
        ...overrides,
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

function assertClose(actual: number, expected: number, message: string, epsilon = 1e-5): void {
    assert.ok(Math.abs(actual - expected) < epsilon, `${message}：期望 ${expected}，实际 ${actual}`);
}

function assertSlotTransform(
    ubo: Float32Array,
    slot: number,
    override: TextureUvTransform | null | undefined,
    texture: AbstractTexture | null | undefined,
    message: string,
): void {
    const resolved = resolveMaterialTextureUvTransform(override, texture);
    const matrix = createTextureUvTransformMatrix(resolved);
    const isEmissive = slot === TEXTURE_UV_SLOT.EMISSIVE;
    const a = isEmissive
        ? TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET
        : TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET + slot * 4;
    const b = isEmissive
        ? TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET
        : TEXTURE_UBO_TRANSFORM_B_FLOAT_OFFSET + slot * 4;
    for (let i = 0; i < 4; i++) {
        assertClose(ubo[a + i], matrix[i], `${message} A[${i}]`);
    }
    assertClose(ubo[b], resolved.offset[0], `${message} offset.x`);
    assertClose(ubo[b + 1], resolved.offset[1], `${message} offset.y`);
    assert.equal(ubo[b + 2], 0, `${message} offset.z`);
    assert.equal(ubo[b + 3], 0, `${message} offset.w`);
}

function assertIdentitySlot(ubo: Float32Array, slot: number, message: string): void {
    const isEmissive = slot === TEXTURE_UV_SLOT.EMISSIVE;
    const a = isEmissive
        ? TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET
        : TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET + slot * 4;
    const b = isEmissive
        ? TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET
        : TEXTURE_UBO_TRANSFORM_B_FLOAT_OFFSET + slot * 4;
    assert.deepEqual(Array.from(ubo.slice(a, a + 4)), [1, 0, 0, 1], `${message} 应为 identity A`);
    assert.deepEqual(Array.from(ubo.slice(b, b + 4)), [0, 0, 0, 0], `${message} 应为零 offset`);
}

function captureShaderWarnings(
    material: { getShaderCode(geometry: RenderableGeometry): string },
    geometry: RenderableGeometry = makeGeometry(),
): { code: string; warnings: string[] } {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    try {
        return { code: material.getShaderCode(geometry), warnings };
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

test('Basic / Lambert：纹理默认值、override 优先级与 setter 只更新 UBO', () => {
    for (const MaterialClass of [MeshBasicMaterial, MeshLambertMaterial]) {
        setupTest();
        const albedo = makeFakeTexture(MaterialClass.name + '_albedo', {
            offset: [0.1, 0.2],
            scale: [2, 3],
            rotation: 0.5,
        });
        const material = new MaterialClass({ albedoTexture: albedo.texture });
        try {
            material.bindGroup;
            let ubo = getMaterialUbo(material);
            assertSlotTransform(ubo, TEXTURE_UV_SLOT.ALBEDO, null, albedo.texture, '纹理默认');
            for (let slot = 1; slot < TEXTURE_UV_SLOT_COUNT; slot++) {
                assertIdentitySlot(ubo, slot, `未使用槽位 ${slot}`);
            }
            assert.equal(ubo[TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET - 1], 0, '不覆盖 UV 变换块前保留区');

            const featureKey = material.featureKey;
            const bindGroup = material._bindGroup;

            material.albedoUvTransform = { offset: [0.5, -0.25] };
            assert.equal(material.featureKey, featureKey, 'UV 变换不应失效 featureKey');
            assert.equal(material._bindGroup, bindGroup, 'UV 变换不应失效 BindGroup');

            ubo = getMaterialUbo(material);
            assertSlotTransform(
                ubo,
                TEXTURE_UV_SLOT.ALBEDO,
                { offset: [0.5, -0.25] },
                albedo.texture,
                '槽位 override + 纹理默认回退'
            );

            material.albedoUvTransform = null;
            ubo = getMaterialUbo(material);
            assertSlotTransform(ubo, TEXTURE_UV_SLOT.ALBEDO, null, albedo.texture, '清除 override');
        } finally {
            material.destroy();
            teardownTest();
        }
    }
});

test('Standard：5 个连续槽位独立解析并写入 UBO 固定偏移', () => {
    setupTest();
    const albedo = makeFakeTexture('albedo', { offset: [0.1, 0.2], scale: [2, 2] });
    const normal = makeFakeTexture('normal', { scale: [1, 3] });
    const mr = makeFakeTexture('mr', { scale: [2, 1], rotation: Math.PI / 2 });
    const ao = makeFakeTexture('ao', { offset: [0.25, 0.75] });
    const lightmap = makeFakeTexture('lightmap', { scale: [0.5, 0.5], rotation: -0.5 });
    const overrides: Array<TextureUvTransform | null | undefined> = [
        { offset: [0.4, 0.5] },
        { rotation: 0.25 },
        undefined,
        { scale: [4, 4], rotation: 0 },
        null,
    ];
    const textures = [albedo, normal, mr, ao, lightmap];

    const material = new MeshStandardMaterial({
        albedoTexture: albedo.texture,
        normalTexture: normal.texture,
        metallicRoughnessTexture: mr.texture,
        aoTexture: ao.texture,
        reflectionTexture: makeFakeTexture('reflection').texture,
        lightmapTexture: lightmap.texture,
        albedoUvTransform: overrides[0],
        normalUvTransform: overrides[1],
        metallicRoughnessUvTransform: overrides[2],
        aoUvTransform: overrides[3],
        lightmapUvTransform: overrides[4],
    });
    try {
        material.bindGroup;
        const ubo = getMaterialUbo(material);
        for (let slot = 0; slot < 5; slot++) {
            assertSlotTransform(
                ubo,
                slot,
                overrides[slot],
                textures[slot].texture,
                `Standard 槽位 ${slot}`
            );
        }
        assert.equal(ubo[76], 1, 'lightmapIntensity 保持在 float 76');
        assert.equal(ubo[77], 1, 'envMapIntensity 保持在 float 77');
        assert.equal(ubo[78], 0, 'alphaTest 默认位于 float 78');
        assert.equal(ubo[79], 1, 'normalScale 默认位于 float 79');
        assert.equal(ubo[120], 1, 'occlusionStrength 默认位于 float 120');
    } finally {
        material.destroy();
        teardownTest();
    }
});

test('缺失贴图且无 override 时所有槽位保持 identity', () => {
    setupTest();
    const basic = new MeshBasicMaterial();
    const standard = new MeshStandardMaterial();
    const points = new PointsMaterial();
    try {
        basic.bindGroup;
        standard.bindGroup;
        points.bindGroup;

        const basicUbo = getMaterialUbo(basic);
        const standardUbo = getMaterialUbo(standard);
        const pointUbo = getMaterialUbo(points);

        assertIdentitySlot(basicUbo, 0, 'Basic albedo');
        for (let slot = 0; slot < TEXTURE_UV_SLOT_COUNT; slot++) {
            assertIdentitySlot(standardUbo, slot, `Standard 槽位 ${slot}`);
        }
        assertIdentitySlot(pointUbo, 0, 'Points albedo');
    } finally {
        basic.destroy();
        standard.destroy();
        points.destroy();
        teardownTest();
    }
});

test('Points / Particle：完整 544B UBO 保留基础参数并写入 albedo 变换', () => {
    for (const MaterialClass of [PointsMaterial, ParticleMaterial]) {
        setupTest();
        const albedo = makeFakeTexture(MaterialClass.name + '_albedo', {
            scale: [2, 2],
            rotation: 0.25,
        });
        const material = new MaterialClass({
            pointSize: 2,
            sizeMode: POINT_SIZE_MODE.PIXEL,
            albedoTexture: albedo.texture,
            albedoUvTransform: { offset: [0.3, 0.4] },
        });
        try {
            material.bindGroup;
            const ubo = getMaterialUbo(material);
            assertClose(ubo[4], 2, 'baseSize 位于 float 4');
            assert.equal(ubo[5], 0, 'PIXEL 模式 usePerspective = 0');
            assert.equal(ubo[6], 0, '基础字段后保留区为 0');
            assert.equal(ubo[79], 0, 'UV 变换块前保留区为 0');
            assertSlotTransform(
                ubo,
                TEXTURE_UV_SLOT.ALBEDO,
                { offset: [0.3, 0.4] },
                albedo.texture,
                `${MaterialClass.name} albedo`
            );
            for (let slot = 1; slot < TEXTURE_UV_SLOT_COUNT; slot++) {
                assertIdentitySlot(ubo, slot, `${MaterialClass.name} 未使用槽位 ${slot}`);
            }
            assert.equal(ubo[120], 0, 'UV 变换块之后保持为 0');
        } finally {
            material.destroy();
            teardownTest();
        }
    }
});

test('clone / createPassVariant 复制 UV transform，且 setter 复制输入对象', () => {
    setupTest();
    const albedo = makeFakeTexture('albedo');
    const input: { offset: [number, number]; rotation: number } = {
        offset: [0.2, 0.3],
        rotation: 0.5,
    };
    const material = new MeshBasicMaterial({
        albedoTexture: albedo.texture,
        albedoUvTransform: input,
    });
    const clone = material.clone();
    const variant = material.createPassVariant({ side: MESH_MATERIAL_SIDE.BACK }) as InstanceType<typeof MeshBasicMaterial>;
    try {
        input.offset[0] = 9;
        assert.deepEqual(material.albedoUvTransform, { offset: [0.2, 0.3], rotation: 0.5 });
        assert.deepEqual(clone.albedoUvTransform, material.albedoUvTransform);
        assert.deepEqual(variant.albedoUvTransform, material.albedoUvTransform);

        clone.albedoUvTransform = { offset: [0.8, 0.9] };
        assert.deepEqual(material.albedoUvTransform, { offset: [0.2, 0.3], rotation: 0.5 });
        assert.equal(variant.side, MESH_MATERIAL_SIDE.BACK);
    } finally {
        variant.destroy();
        clone.destroy();
        material.destroy();
        teardownTest();
    }

    setupTest();
    const standard = new MeshStandardMaterial({
        albedoUvTransform: { offset: [0.1, 0.1] },
        normalUvTransform: { scale: [2, 2] },
        metallicRoughnessUvTransform: { rotation: 0.5 },
        aoUvTransform: { offset: [0.3, 0.3] },
        lightmapUvTransform: { scale: [0.5, 0.5] },
    });
    const standardClone = standard.clone();
    const standardVariant = standard.createPassVariant() as InstanceType<typeof MeshStandardMaterial>;
    try {
        for (const target of [standardClone, standardVariant]) {
            assert.deepEqual(target.albedoUvTransform, standard.albedoUvTransform);
            assert.deepEqual(target.normalUvTransform, standard.normalUvTransform);
            assert.deepEqual(target.metallicRoughnessUvTransform, standard.metallicRoughnessUvTransform);
            assert.deepEqual(target.aoUvTransform, standard.aoUvTransform);
            assert.deepEqual(target.lightmapUvTransform, standard.lightmapUvTransform);
        }
    } finally {
        standardVariant.destroy();
        standardClone.destroy();
        standard.destroy();
        teardownTest();
    }
});

test('fragment shader 在各贴图槽应用 UV 变换且无占位符告警', () => {
    setupTest();
    const texture = makeFakeTexture('tex');
    const basic = new MeshBasicMaterial({ albedoTexture: texture.texture });
    const lambert = new MeshLambertMaterial({ albedoTexture: texture.texture });
    const standard = new MeshStandardMaterial({
        albedoTexture: texture.texture,
        normalTexture: texture.texture,
        metallicRoughnessTexture: texture.texture,
        aoTexture: texture.texture,
        lightmapTexture: texture.texture,
    });
    const points = new PointsMaterial({ albedoTexture: texture.texture });
    const particle = new ParticleMaterial({ albedoTexture: texture.texture });
    try {
        const basicResult = captureShaderWarnings(basic);
        assert.equal(basicResult.warnings.length, 0);
        assert.ok(basicResult.code.includes('fn applyUvTransform'));
        assert.ok(basicResult.code.includes('applyUvTransform(albedoBaseUv, ubo.uvTransformA[0], ubo.uvTransformB[0])'));

        const lambertResult = captureShaderWarnings(lambert);
        assert.equal(lambertResult.warnings.length, 0);
        assert.ok(lambertResult.code.includes('applyUvTransform(albedoBaseUv, ubo.uvTransformA[0], ubo.uvTransformB[0])'));

        const standardResult = captureShaderWarnings(standard, makeGeometry({ hasTangents: true }));
        assert.equal(standardResult.warnings.length, 0);
        for (const slot of [0, 1, 2, 3]) {
            assert.ok(
                standardResult.code.includes(`ubo.uvTransformA[${slot}]`),
                `Standard shader 应使用 UV transform 槽位 ${slot}`
            );
        }
        assert.ok(
            standardResult.code.includes('applyUvTransform(lightmapBaseUv, ubo.uvTransformA[4], ubo.uvTransformB[4])')
        );

        for (const material of [points, particle]) {
            const result = captureShaderWarnings(material);
            assert.equal(result.warnings.length, 0, `${material.name} shader 不应有占位符告警`);
            assert.ok(result.code.includes('applyUvTransform(in.uv, ubo.uvTransformA[0], ubo.uvTransformB[0])'));
            assert.ok(!result.code.includes('#{'));
        }
    } finally {
        basic.destroy();
        lambert.destroy();
        standard.destroy();
        points.destroy();
        particle.destroy();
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
    console.error(`material-uv-transform: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`material-uv-transform: ${tests.length} tests passed`);
