/// <reference types="node" />
/**
 * 动态反射 Step 4：MeshStandardMaterial 与动态探针纹理接入测试。
 *
 * 覆盖：探针纹理绑定 / 自动 mip 同步 / 分辨率重建后的 BindGroup 刷新、
 * reflectionTexture setter、useEnvironment 互斥、shader mip 最大值口径与所有权语义。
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

const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { ResourceManager } = require('../src/core/resource/resource-manager') as typeof import('../src/core/resource/resource-manager');
const { GPUTexturePool } = require('../src/core/render/gpu-texture-pool') as typeof import('../src/core/render/gpu-texture-pool');
const { DefaultValue } = require('../src/default-value') as typeof import('../src/default-value');
const { TextureManager } = require('../src/texture/texture-manager') as typeof import('../src/texture/texture-manager');
const { TextureSamplerCache } = require('../src/texture/sampler-cache') as typeof import('../src/texture/sampler-cache');
const { ReflectionProbeComponent } = require('../src/reflection/reflection-probe-component') as typeof import('../src/reflection/reflection-probe-component');
const { MeshStandardMaterial } = require('../src/material/mesh-standard-material') as typeof import('../src/material/mesh-standard-material');
const { COLOR_SPACE } = require('../src/color/color-space') as typeof import('../src/color/color-space');
const { TEXTURE_FORMAT } = require('../src/constant') as typeof import('../src/constant');

import type { RenderableGeometry } from '../src/geometry/renderable-geometry';

let nextMockId = 1;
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
        const textureId = nextMockId++;
        return {
            textureId,
            createView(): GPUTextureView {
                return { id: nextMockId++, textureId } as unknown as GPUTextureView;
            },
            destroy(): void { },
        } as unknown as GPUTexture;
    },
    createBindGroupLayout(): GPUBindGroupLayout {
        return { id: nextMockId++ } as unknown as GPUBindGroupLayout;
    },
    createBindGroup(desc: GPUBindGroupDescriptor): GPUBindGroup {
        const entries = Array.from(desc.entries);
        createdBindGroups.push({ ...desc, entries: entries.map(entry => ({ ...entry })) });
        return { id: nextMockId++ } as unknown as GPUBindGroup;
    },
} as unknown as GPUDevice;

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
    return source;
}

function latestBindGroupEntries(): Map<number, GPUBindingResource> {
    const desc = createdBindGroups[createdBindGroups.length - 1];
    assert.ok(desc, '应已创建 BindGroup');
    return new Map(Array.from(desc.entries).map(entry => [entry.binding, entry.resource]));
}

function setupTest(): void {
    nextMockId = 1;
    createdBindGroups.length = 0;
    setGPUDeviceProvider(() => fakeDevice);
    GPUTexturePool.instance.clearAll();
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
    GPUTexturePool.instance.clearAll();
    setGPUDeviceProvider(null);
}

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('标准材质绑定动态探针纹理并自动同步 mip / 重建 BindGroup', () => {
    setupTest();
    const probe = new ReflectionProbeComponent({ resolution: 16 });
    const material = new MeshStandardMaterial({ reflectionIntensity: 1.5 });
    try {
        const target = probe.ensureTarget(true);
        const probeTexture = probe.reflectionTexture!;
        assert.equal(target.colorFormat, TEXTURE_FORMAT.RGBA_16_FLOAT);
        assert.equal(probeTexture.mipLevelCount, 5);

        material.reflectionTexture = probeTexture;
        const firstBindGroup = material.bindGroup;
        const ubo = getMaterialUbo(material);
        assert.equal(ubo[6], 5, '材质 UBO 应写入探针 mip 层数');
        assert.equal(ubo[7], 1.5, 'reflectionIntensity 应写入 UBO');
        const firstReflectionView = latestBindGroupEntries().get(6) as unknown as {
            textureId?: number;
        };
        assert.ok(firstReflectionView?.textureId, '反射槽位应绑定探针 cube 视图');

        const defines = material.getShaderDefines(makeGeometry());
        assert.ok(defines.includes('HAS_MATERIAL_REFLECTION'));
        assert.ok(!defines.includes('USE_IBL'));
        const shaderCode = material.getShaderCode(makeGeometry());
        assert.ok(shaderCode.includes('maxReflectionMip = max(ubo.reflectionMipLevelCount - 1.0, 0.0)'),
            'shader 应把 mip 层数换算为最大 mip 索引');
        assert.ok(shaderCode.includes('clamp( sqrt(roughness) * maxReflectionMip, 0.0, maxReflectionMip)'));
        assert.ok(!shaderCode.includes('#{'));

        const revisionBefore = probeTexture.revision;
        probe.resolution = 8;
        assert.ok(probeTexture.revision > revisionBefore, '分辨率重建应递增纹理 revision');
        assert.equal(probeTexture.mipLevelCount, 4);

        const secondBindGroup = material.bindGroup;
        assert.notEqual(secondBindGroup, firstBindGroup, '纹理重建后应刷新材质 BindGroup');
        assert.equal(getMaterialUbo(material)[6], 4, 'mip 层数应同步为新的 4 层');
        const secondReflectionView = latestBindGroupEntries().get(6) as unknown as {
            textureId?: number;
        };
        assert.ok(secondReflectionView?.textureId);
        assert.notEqual(
            secondReflectionView.textureId,
            firstReflectionView.textureId,
            '反射槽位应改用重建后的新 cube 纹理视图'
        );
        assert.equal(
            (probeTexture.getView() as unknown as { textureId?: number }).textureId,
            secondReflectionView.textureId,
            '当前视图应来自新纹理'
        );

        const featureKey = material.featureKey;
        material.reflectionIntensity = 2.5;
        assert.equal(getMaterialUbo(material)[7], 2.5);
        assert.equal(material.featureKey, featureKey, '强度只写 UBO，不失效 featureKey');
        assert.equal(material.bindGroup, secondBindGroup, '强度变化不重建 BindGroup');

        const clone = material.clone();
        try {
            assert.equal(clone.reflectionTexture, probeTexture, 'clone 应共享探针纹理引用');
            clone.reflectionTexture = null;
            assert.equal(material.reflectionTexture, probeTexture, '修改克隆不应影响原材质');
        } finally {
            clone.destroy();
        }
    } finally {
        material.destroy();
        probe.destroy();
        teardownTest();
    }
});

test('标准材质 reflectionTexture setter / useEnvironment 互斥与默认回退', () => {
    setupTest();
    const probe = new ReflectionProbeComponent({ resolution: 8 });
    const material = new MeshStandardMaterial();
    try {
        const target = probe.ensureTarget(true);
        const probeTexture = probe.reflectionTexture!;
        const geometry = makeGeometry();
        const emptyDefines = material.getShaderDefines(geometry);
        assert.ok(!emptyDefines.includes('HAS_MATERIAL_REFLECTION'));
        material.bindGroup;
        assert.equal(getMaterialUbo(material)[6], 1, '无反射纹理时 mip 数回退 1');

        const featureKeyBefore = material.featureKey;
        const bindGroupBefore = material.bindGroup;
        material.reflectionTexture = probeTexture;
        assert.equal(material.reflectionTexture, probeTexture);
        const withTextureDefines = material.getShaderDefines(geometry);
        assert.ok(withTextureDefines.includes('HAS_MATERIAL_REFLECTION'));
        assert.notEqual(material.featureKey, featureKeyBefore, '贴图切换应失效 featureKey');
        assert.equal(getMaterialUbo(material)[6], target.mipLevelCount);
        assert.notEqual(material.bindGroup, bindGroupBefore, '贴图切换应重建 BindGroup');

        material.useEnvironment = true;
        const envDefines = material.getShaderDefines(geometry);
        assert.ok(envDefines.includes('USE_IBL'));
        assert.ok(!envDefines.includes('HAS_MATERIAL_REFLECTION'), 'IBL 开启时旧反射通道应互斥停用');

        material.useEnvironment = false;
        assert.ok(material.getShaderDefines(geometry).includes('HAS_MATERIAL_REFLECTION'));

        material.reflectionTexture = null;
        assert.equal(material.reflectionTexture, null);
        assert.ok(!material.getShaderDefines(geometry).includes('HAS_MATERIAL_REFLECTION'));
        material.bindGroup;
        assert.equal(getMaterialUbo(material)[6], 1, '清除反射纹理后 mip 数回退 1');

        // 所有权语义：材质默认销毁不销毁借用纹理
        const destroyCalls = { count: 0 };
        const originalDestroy = probeTexture.destroy.bind(probeTexture);
        (probeTexture as unknown as { destroy: () => void }).destroy = () => {
            destroyCalls.count++;
        };
        try {
            material.destroy();
            assert.equal(destroyCalls.count, 0, 'material.destroy() 默认不应销毁借用纹理');
        } finally {
            (probeTexture as unknown as { destroy: () => void }).destroy = originalDestroy;
        }
    } finally {
        probe.destroy();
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
    process.exit(1);
}

console.log(`reflection-material-integration: ${tests.length} tests passed`);
