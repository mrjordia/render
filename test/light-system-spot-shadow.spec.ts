/// <reference types="node" />
/**
 * LightSystem 聚光灯阴影条目映射测试：shadowLightIndex / cascadeCount / 阴影 UBO 写入。
 */
import { strict as assert } from 'node:assert';
import type { Matrix44 as Matrix44Type } from '../src/math/matrix44';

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
const { Entity } = require('../src/core/entity') as typeof import('../src/core/entity');
const { LightSystem } = require('../src/core/system/light-system') as typeof import('../src/core/system/light-system');
const { updateWorldMatrices } = require('../src/core/system/transform-system') as typeof import('../src/core/system/transform-system');
const { SpotLightComponent } = require('../src/light/spot-light-component') as typeof import('../src/light/spot-light-component');
const { Matrix44 } = require('../src/math/matrix44') as typeof import('../src/math/matrix44');
const { Vector3 } = require('../src/math/vector3') as typeof import('../src/math/vector3');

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

function close(actual: number, expected: number, message: string, epsilon = 1e-5): void {
    assert.ok(
        Math.abs(actual - expected) < epsilon,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
}

function makeMatrix(offset: number): Matrix44Type {
    const matrix = new Matrix44();
    for (let i = 0; i < 16; i++) {
        matrix.elements[i] = offset + i;
    }
    return matrix;
}

function setup(): void {
    nextMockId = 1;
    setGPUDeviceProvider(() => fakeDevice);
}

function teardown(): void {
    const originalLog = console.log;
    console.log = () => { };
    try {
        ResourceManager.instance.releaseAll();
    } finally {
        console.log = originalLog;
    }
    setGPUDeviceProvider(null);
}

function testSpotShadowEntryMapping(): void {
    setup();
    const lightSystem = new LightSystem();
    try {
        const root = new Entity('light-root');

        const spot1 = new SpotLightComponent({
            castShadow: true,
            shadowBias: 0.002,
            shadowNormalBias: 1.5,
            range: 12,
        });
        const entity1 = new Entity('spot-1');
        entity1.transformComponent.position = new Vector3(1, 2, 3);
        entity1.addComponent(spot1);
        root.add(entity1);

        const spot2 = new SpotLightComponent({
            castShadow: true,
            shadowBias: 0.004,
            shadowNormalBias: 2,
            range: 14,
        });
        const entity2 = new Entity('spot-2');
        entity2.transformComponent.position = new Vector3(-2, 3, 4);
        entity2.addComponent(spot2);
        root.add(entity2);

        const spotNoShadow = new SpotLightComponent({ range: 10 });
        const entity3 = new Entity('spot-no-shadow');
        entity3.transformComponent.position = new Vector3(0, 1, 0);
        entity3.addComponent(spotNoShadow);
        root.add(entity3);

        updateWorldMatrices([root]);
        lightSystem.update(0, [root]);
        lightSystem.updateSelection(null);

        const matrix0 = makeMatrix(1);
        const matrix1 = makeMatrix(101);
        lightSystem.addShadowEntity(matrix0, spot1.shadowBias, spot1, 1, [], 0.25);
        lightSystem.addShadowEntity(matrix1, spot2.shadowBias, spot2);

        lightSystem.updateData();

        const selected = lightSystem.selectedLights;
        assert.equal(selected.length, 3, '应选中全部 3 盏聚光灯');

        const internal = lightSystem as unknown as {
            _lightData: Float32Array;
            _shadowData: Float32Array;
            _shadowMapSize: number;
        };
        const lightData = internal._lightData;
        const shadowData = internal._shadowData;
        const stride = 24;

        const shadowIndices = new Map<object, number>();
        for (let i = 0; i < selected.length; i++) {
            const light = selected[i];
            const ofs = i * stride;
            const pos = light.getWorldPosition();
            close(lightData[ofs + 4], pos.x, `${light.name} UBO 位置 x`);
            close(lightData[ofs + 5], pos.y, `${light.name} UBO 位置 y`);
            close(lightData[ofs + 6], pos.z, `${light.name} UBO 位置 z`);
            shadowIndices.set(light, lightData[ofs + 16]);
            assert.equal(lightData[ofs + 17], 1, `${light.name} cascadeCount 应为 1`);
            close(lightData[ofs + 23], light.shadowNormalBias, `${light.name} UBO shadowNormalBias`);
        }

        assert.equal(shadowIndices.get(spot1), 0, '第一盏投影聚光灯 shadowIndex 应为 0');
        assert.equal(shadowIndices.get(spot2), 1, '第二盏投影聚光灯 shadowIndex 应为 1');
        assert.equal(shadowIndices.get(spotNoShadow), -1, '未开启 castShadow 的聚光灯 shadowIndex 应为 -1');

        for (let i = 0; i < 16; i++) {
            close(shadowData[i], matrix0.elements[i], `阴影条目 0 矩阵元素 ${i}`);
        }
        close(shadowData[16], spot1.shadowBias, '阴影条目 0 bias');
        close(shadowData[17], internal._shadowMapSize, '阴影条目 0 mapSize');
        close(shadowData[18], 0.25, '阴影条目 0 texelWorldSize 应写入 UBO');

        const offset1 = 20;
        for (let i = 0; i < 16; i++) {
            close(shadowData[offset1 + i], matrix1.elements[i], `阴影条目 1 矩阵元素 ${i}`);
        }
        close(shadowData[offset1 + 16], spot2.shadowBias, '阴影条目 1 bias');
        close(shadowData[offset1 + 17], internal._shadowMapSize, '阴影条目 1 mapSize');
        close(shadowData[offset1 + 18], 0, '未传 texelWorldSize 时默认写 0');
    } finally {
        lightSystem.destroy();
        teardown();
    }
}

let failed = 0;
try {
    testSpotShadowEntryMapping();
    console.log('  ok - 聚光灯阴影条目映射到 shadowLightIndex / cascadeCount / 阴影 UBO');
} catch (error) {
    failed++;
    console.error('  FAIL - 聚光灯阴影条目映射到 shadowLightIndex / cascadeCount / 阴影 UBO');
    console.error(error);
}

if (failed > 0) {
    process.exit(1);
}

console.log('light-system-spot-shadow: 1 tests passed');
