/// <reference types="node" />
/**
 * 粒子系统 Step 3：Billboard 朝向、透明排序与实例速度通道测试。
 *
 * 覆盖：
 * - `billboardMode` / `billboardAxis` / `velocityStretch` / `sortMode` 配置解析与能力矩阵；
 * - 粒子实例布局扩展（速度 vec4）与 CPU 打包；
 * - CPU billboard 按相机距离从远到近排序（不修改模拟数组）；
 * - `ParticleMaterial` 的朝向 define、PointUBO 参数写入与 featureKey 语义；
 * - `ParticleEmitterComponent` 在实体本地空间下注入排序相机、材质配置联动。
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

const globalAnyInit = globalThis as unknown as Record<string, unknown>;
globalAnyInit.GPUBufferUsage = {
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
globalAnyInit.GPUShaderStage = { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
globalAnyInit.GPUTextureUsage = {
    COPY_SRC: 1,
    COPY_DST: 2,
    TEXTURE_BINDING: 4,
    STORAGE_BINDING: 8,
    RENDER_ATTACHMENT: 16,
};

const {
    computeParticleFixedBounds,
    createParticleInstanceLayout,
    getParticleBackendCapabilities,
    PARTICLE_ATTRIBUTE_LOCATION,
    PARTICLE_BACKEND,
    PARTICLE_BILLBOARD_MODE,
    PARTICLE_FLOAT_OFFSET,
    PARTICLE_GPU_INSTANCE_BYTES,
    PARTICLE_INSTANCE_BYTES,
    PARTICLE_INSTANCE_FLOATS,
    PARTICLE_EMITTER_SHAPE,
    PARTICLE_SHADER_KEYS,
    PARTICLE_SORT_MODE,
    ParticleBuffer,
    ParticleEmitter,
    ParticleEmitterComponent,
    ParticleGpuEmitterComponent,
    ParticleMaterial,
    resolveParticleEmitterConfig,
    warnUnsupportedParticleConfig,
} = require('../src/particle') as typeof import('../src/particle');
const { Aabb } = require('../src/math/aabb') as typeof import('../src/math/aabb');
const { Sphere } = require('../src/math/sphere') as typeof import('../src/math/sphere');
const { Vector3 } = require('../src/math/vector3') as typeof import('../src/math/vector3');
const { Entity } = require('../src/core/entity') as typeof import('../src/core/entity');
const { Scene } = require('../src/core/scene') as typeof import('../src/core/scene');
const { ParticleSystem } = require('../src/core/system/particle-system') as typeof import('../src/core/system/particle-system');
const { PerspectiveCameraComponent } = require('../src/camera/perspective-camera-component') as typeof import('../src/camera/perspective-camera-component');
const { updateWorldMatrices } = require('../src/core/system/transform-system') as typeof import('../src/core/system/transform-system');
const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { ResourceManager } = require('../src/core/resource/resource-manager') as typeof import('../src/core/resource/resource-manager');
const { DefaultValue } = require('../src/default-value') as typeof import('../src/default-value');
const { TextureManager } = require('../src/texture/texture-manager') as typeof import('../src/texture/texture-manager');
const { TextureSamplerCache } = require('../src/texture/sampler-cache') as typeof import('../src/texture/sampler-cache');

type ParticleEmitterInstance = InstanceType<typeof ParticleEmitter>;
type ParticleMaterialInstance = InstanceType<typeof ParticleMaterial>;

const tests: Array<[string, () => void | Promise<void>]> = [];
function test(name: string, run: () => void | Promise<void>): void {
    tests.push([name, run]);
}

function close(actual: number, expected: number, message: string, epsilon = 1e-5): void {
    assert.ok(
        Math.abs(actual - expected) < epsilon,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
}

function closeArray(
    actual: ArrayLike<number>,
    expected: ArrayLike<number>,
    message: string,
    epsilon = 1e-5
): void {
    assert.equal(actual.length, expected.length, `${message}：长度不匹配`);
    for (let i = 0; i < expected.length; i++) {
        close(actual[i], expected[i], `${message}[${i}]`, epsilon);
    }
}

function captureWarnings(run: () => void): string[] {
    const original = console.warn;
    const messages: string[] = [];
    console.warn = (...args: unknown[]) => {
        messages.push(args.map(item => String(item)).join(' '));
    };
    try {
        run();
    } finally {
        console.warn = original;
    }
    return messages;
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

function setupFakeGPU(): void {
    nextMockId = 1;
    setGPUDeviceProvider(() => fakeDevice);
}

function teardownFakeGPU(): void {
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

function createEmitter(
    config: Parameters<typeof resolveParticleEmitterConfig>[0],
    capacity = 16
): ParticleEmitterInstance {
    return new ParticleEmitter(new ParticleBuffer({ capacity, name: 'particle-step3' }), config);
}

function makeGeometry(): Parameters<ParticleMaterialInstance['getShaderCode']>[0] {
    return {
        hasTangents: false,
        isSkinned: false,
        isInstanced: true,
        hasInstanceColor: true,
        hasVertexColors: false,
        hasUv2: false,
        instanceColorSpace: 1,
    } as unknown as Parameters<ParticleMaterialInstance['getShaderCode']>[0];
}

function captureShader(material: ParticleMaterialInstance): { code: string; warnings: string[] } {
    const original = console.warn;
    const warnings: string[] = [];
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(item => String(item)).join(' '));
    };
    try {
        return { code: material.getShaderCode(makeGeometry()), warnings };
    } finally {
        console.warn = original;
    }
}

test('配置契约：billboard / sortMode 默认值、归一化与非法回退', () => {
    const defaults = resolveParticleEmitterConfig();
    assert.equal(defaults.billboardMode, PARTICLE_BILLBOARD_MODE.SCREEN);
    closeArray([defaults.billboardAxis.x, defaults.billboardAxis.y, defaults.billboardAxis.z], [0, 1, 0], '默认轴');
    assert.equal(defaults.velocityStretch, 1);
    assert.equal(defaults.sortMode, PARTICLE_SORT_MODE.NONE);

    const resolved = resolveParticleEmitterConfig({
        billboardMode: PARTICLE_BILLBOARD_MODE.AXIS,
        billboardAxis: new Vector3(3, 4, 0),
        velocityStretch: 2.5,
        sortMode: PARTICLE_SORT_MODE.CAMERA,
    });
    assert.equal(resolved.billboardMode, PARTICLE_BILLBOARD_MODE.AXIS);
    closeArray([resolved.billboardAxis.x, resolved.billboardAxis.y, resolved.billboardAxis.z], [0.6, 0.8, 0], '轴归一化');
    close(resolved.velocityStretch, 2.5, '拉伸系数');
    assert.equal(resolved.sortMode, PARTICLE_SORT_MODE.CAMERA);

    const zeroAxis = resolveParticleEmitterConfig({ billboardAxis: new Vector3(0, 0, 0) });
    closeArray([zeroAxis.billboardAxis.x, zeroAxis.billboardAxis.y, zeroAxis.billboardAxis.z], [0, 1, 0], '零轴回退');
    assert.equal(resolveParticleEmitterConfig({ velocityStretch: -3 }).velocityStretch, 0);
    assert.equal(resolveParticleEmitterConfig({ velocityStretch: Number.NaN }).velocityStretch, 1);
    assert.equal(
        resolveParticleEmitterConfig({ billboardMode: 'invalid' as never }).billboardMode,
        PARTICLE_BILLBOARD_MODE.SCREEN
    );
    assert.equal(
        resolveParticleEmitterConfig({ sortMode: 'invalid' as never }).sortMode,
        PARTICLE_SORT_MODE.NONE
    );
});

test('后端能力与告警：billboard 模式 / 相机排序', () => {
    const cpu = getParticleBackendCapabilities(PARTICLE_BACKEND.CPU_BILLBOARD);
    assert.deepEqual(cpu.billboardModes, [
        PARTICLE_BILLBOARD_MODE.SCREEN,
        PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH,
        PARTICLE_BILLBOARD_MODE.AXIS,
    ]);
    assert.equal(cpu.cameraSorting, true);

    const gpu = getParticleBackendCapabilities(PARTICLE_BACKEND.GPU_BILLBOARD);
    assert.deepEqual(gpu.billboardModes, cpu.billboardModes);
    assert.equal(gpu.cameraSorting, false);

    const mesh = getParticleBackendCapabilities(PARTICLE_BACKEND.CPU_MESH);
    assert.deepEqual(mesh.billboardModes, []);
    assert.equal(mesh.cameraSorting, false);

    let fields: string[] = [];
    const cpuWarnings = captureWarnings(() => {
        fields = warnUnsupportedParticleConfig(PARTICLE_BACKEND.CPU_BILLBOARD, {
            billboardMode: PARTICLE_BILLBOARD_MODE.AXIS,
            sortMode: PARTICLE_SORT_MODE.CAMERA,
        }, 'CpuTest');
    });
    assert.deepEqual(fields, []);
    assert.equal(cpuWarnings.length, 0);

    const gpuWarnings = captureWarnings(() => {
        fields = warnUnsupportedParticleConfig(PARTICLE_BACKEND.GPU_BILLBOARD, {
            billboardMode: PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH,
            sortMode: PARTICLE_SORT_MODE.CAMERA,
        }, 'GpuTest');
    });
    assert.deepEqual(fields, ['sortMode']);
    assert.equal(gpuWarnings.length, 1);

    const meshWarnings = captureWarnings(() => {
        fields = warnUnsupportedParticleConfig(PARTICLE_BACKEND.CPU_MESH, {
            billboardMode: PARTICLE_BILLBOARD_MODE.AXIS,
            sortMode: PARTICLE_SORT_MODE.CAMERA,
        }, 'MeshTest');
    });
    assert.deepEqual(fields, ['billboardMode', 'sortMode']);
    assert.equal(meshWarnings.length, 2);
});

test('实例布局：20 floats / 80 bytes、速度属性与 GPU 实例字节数', () => {
    assert.equal(PARTICLE_INSTANCE_FLOATS, 20);
    assert.equal(PARTICLE_INSTANCE_BYTES, 80);
    assert.equal(PARTICLE_GPU_INSTANCE_BYTES, 80);
    assert.equal(PARTICLE_FLOAT_OFFSET.VELOCITY, 16);
    assert.equal(PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_VELOCITY, 7);
    assert.equal(PARTICLE_SHADER_KEYS.INSTANCE_VELOCITY, 'instanceVelocityLocation');

    const layout = createParticleInstanceLayout();
    assert.equal(layout.arrayStride, 80);
    const velocityAttr = layout.attributes.find(
        item => item.shaderLocation === PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_VELOCITY
    );
    assert.ok(velocityAttr, '应包含速度实例属性');
    assert.equal(velocityAttr!.offset, 64);
});

test('FIXED 包围体：VELOCITY_STRETCH 按最大速度扩张尺寸', () => {
    const base = {
        shape: PARTICLE_EMITTER_SHAPE.POINT,
        speedMin: 0,
        speedMax: 3,
        lifetimeMin: 1,
        lifetimeMax: 1,
        startSize: 1,
        endSize: 1,
        sizeVariance: 0,
        gravity: new Vector3(0, 0, 0),
    };
    const screen = new Sphere(0, 0, 0, 0);
    const screenAabb = new Aabb(0, 0, 0, 0, 0, 0);
    computeParticleFixedBounds(resolveParticleEmitterConfig(base), screen, screenAabb);
    const stretched = new Sphere(0, 0, 0, 0);
    const stretchedAabb = new Aabb(0, 0, 0, 0, 0, 0);
    computeParticleFixedBounds(resolveParticleEmitterConfig({
        ...base,
        billboardMode: PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH,
        velocityStretch: 2,
    }), stretched, stretchedAabb);
    close(screen.radius, 3.5 * Math.sqrt(3), '普通 billboard FIXED 半径');
    close(stretched.radius, 6.5 * Math.sqrt(3), '拉伸 billboard FIXED 半径');
});

test('CPU 打包：速度通道写入实例数据', () => {
    const emitter = createEmitter({
        autoPlay: false,
        capacity: 4,
        maxParticles: 4,
        shape: PARTICLE_EMITTER_SHAPE.POINT,
        direction: new Vector3(1, 0, 0),
        spread: 0,
        speedMin: 5,
        speedMax: 5,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 10,
        lifetimeMax: 10,
        fixedStep: 0,
        maxDelta: 10,
    }, 4);
    emitter.burst(1);
    emitter.manualStep(0.25);
    const floats = emitter.buffer.floats;
    const offset = PARTICLE_FLOAT_OFFSET.VELOCITY;
    closeArray(floats.slice(offset, offset + 4), [5, 0, 0, 0], '实例速度通道');
});

test('CPU 透明排序：按相机距离从远到近打包且不修改模拟数组', () => {
    const emitter = createEmitter({
        autoPlay: false,
        capacity: 16,
        maxParticles: 16,
        seed: 7,
        shape: PARTICLE_EMITTER_SHAPE.LINE,
        shapeSize: new Vector3(10, 0, 0),
        speedMin: 0,
        speedMax: 0,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 10,
        lifetimeMax: 10,
        fixedStep: 0,
        maxDelta: 10,
        sortMode: PARTICLE_SORT_MODE.CAMERA,
    }, 16);
    emitter.burst(16);
    const simulatedBefore = emitter.sampleLiveParticles().positions.slice();
    const floats = emitter.buffer.floats;
    const readX = (slot: number): number => floats[
        slot * PARTICLE_INSTANCE_FLOATS + PARTICLE_FLOAT_OFFSET.POSITION
    ];

    emitter.setSortCameraPosition(new Vector3(100, 0, 0));
    emitter.manualStep(0.001);
    for (let i = 1; i < emitter.aliveCount; i++) {
        assert.ok(readX(i - 1) <= readX(i) + 1e-5, `相机在 +X 时应 x 升序（第 ${i} 项）`);
    }

    emitter.setSortCameraPosition(new Vector3(-100, 0, 0));
    emitter.manualStep(0.001);
    for (let i = 1; i < emitter.aliveCount; i++) {
        assert.ok(readX(i - 1) >= readX(i) - 1e-5, `相机在 -X 时应 x 降序（第 ${i} 项）`);
    }
    assert.deepEqual(
        Array.from(emitter.sampleLiveParticles().positions),
        Array.from(simulatedBefore),
        '排序不应修改模拟数组顺序'
    );

    emitter.setSortCameraPosition(null);
    emitter.manualStep(0.001);
    for (let i = 0; i < emitter.aliveCount; i++) {
        close(readX(i), simulatedBefore[i * 3], `清除相机后恢复模拟顺序（第 ${i} 项）`);
    }
});

test('ParticleMaterial：PointUBO 参数、featureKey 与朝向着色器分支', () => {
    setupFakeGPU();
    const material = new ParticleMaterial({
        billboardMode: PARTICLE_BILLBOARD_MODE.AXIS,
        billboardAxis: new Vector3(0, 0, 0),
        velocityStretch: -2,
    });
    try {
        material.bindGroup;
        const data = material.uniformBufferRes!.sourceData as Float32Array;
        assert.equal(data.length, 136);
        close(data[12], 0, 'velocityStretch 写入 float 12（负数钳制为 0）');
        closeArray(data.slice(8, 12), [0, 1, 0, 0], '零轴回退到 +Y');
        const keyWithAxis = material.featureKey;
        assert.ok(keyWithAxis.includes(':bb:axis'));

        material.billboardAxis = new Vector3(0, 0, 2);
        closeArray((material.uniformBufferRes!.sourceData as Float32Array).slice(8, 12), [0, 0, 1, 0], '轴归一化写入');
        assert.equal(material.featureKey, keyWithAxis, '轴变化不失效 featureKey');

        material.velocityStretch = 0.5;
        close((material.uniformBufferRes!.sourceData as Float32Array)[12], 0.5, '拉伸系数写入');
        assert.equal(material.featureKey, keyWithAxis, '拉伸系数变化不失效 featureKey');

        material.billboardMode = PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH;
        assert.notEqual(material.featureKey, keyWithAxis, '朝向模式变化应失效 featureKey');
        const velocityResult = captureShader(material);
        assert.equal(velocityResult.warnings.length, 0, 'velocity 朝向着色器不应有占位符告警');
        assert.ok(velocityResult.code.includes('ubo.particleParams.x'), '应编入速度拉伸分支');
        assert.ok(velocityResult.code.includes('projectedVelocity'), '应编入速度投影逻辑');

        material.billboardMode = PARTICLE_BILLBOARD_MODE.AXIS;
        const axisResult = captureShader(material);
        assert.equal(axisResult.warnings.length, 0, 'axis 朝向着色器不应有占位符告警');
        assert.ok(axisResult.code.includes('ubo.particleAxis.xyz'), '应编入固定轴分支');
    } finally {
        material.destroy();
        teardownFakeGPU();
    }
});

test('ParticleMaterial：默认 SCREEN 朝向不启用额外分支', () => {
    setupFakeGPU();
    const material = new ParticleMaterial();
    try {
        material.bindGroup;
        assert.equal(material.billboardMode, PARTICLE_BILLBOARD_MODE.SCREEN);
        assert.equal(material.velocityStretch, 1);
        closeArray(
            [
                material.billboardAxis.x,
                material.billboardAxis.y,
                material.billboardAxis.z,
            ],
            [0, 1, 0],
            '默认固定轴'
        );
        const data = material.uniformBufferRes!.sourceData as Float32Array;
        close(data[12], 1, '默认 velocityStretch');
        closeArray(data.slice(8, 12), [0, 1, 0, 0], '默认 billboardAxis');
        assert.equal(material.featureKey.includes(':bb:screen'), true);
        const result = captureShader(material);
        assert.equal(result.warnings.length, 0);
        assert.ok(!result.code.includes('ubo.particleParams.x'), '默认不应编入速度拉伸分支');
        assert.ok(!result.code.includes('ubo.particleAxis.xyz'), '默认不应编入固定轴分支');
    } finally {
        material.destroy();
        teardownFakeGPU();
    }
});

test('ParticleEmitterComponent：本地空间相机换算与材质朝向联动', () => {
    setupFakeGPU();
    const component = new ParticleEmitterComponent({
        autoPlay: false,
        capacity: 16,
        maxParticles: 16,
        seed: 11,
        shape: PARTICLE_EMITTER_SHAPE.LINE,
        shapeSize: new Vector3(10, 0, 0),
        speedMin: 0,
        speedMax: 0,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 10,
        lifetimeMax: 10,
        fixedStep: 0,
        maxDelta: 10,
        billboardMode: PARTICLE_BILLBOARD_MODE.AXIS,
        billboardAxis: new Vector3(0, 1, 1),
        velocityStretch: 3,
        sortMode: PARTICLE_SORT_MODE.CAMERA,
    }, {
        autoFlush: false,
    });
    const scene = new Scene({});
    const entity = new Entity('sort-emitter');
    entity.addComponent(component);
    entity.transformComponent.position = new Vector3(10, 0, 0);
    scene.add(entity);
    updateWorldMatrices(scene.rootEntities);
    try {
        assert.equal(component.particleMaterial.billboardMode, PARTICLE_BILLBOARD_MODE.AXIS);
        close(component.particleMaterial.billboardAxis.y, Math.SQRT1_2, '材质轴归一化 y');
        close(component.particleMaterial.billboardAxis.z, Math.SQRT1_2, '材质轴归一化 z');
        assert.equal(component.particleMaterial.velocityStretch, 3);

        component.burst(12);
        component.update(0.001, new Vector3(110, 0, 0));
        const floats = component.emitter.buffer.floats;
        const readX = (slot: number): number => floats[
            slot * PARTICLE_INSTANCE_FLOATS + PARTICLE_FLOAT_OFFSET.POSITION
        ];
        for (let i = 1; i < component.emitter.aliveCount; i++) {
            assert.ok(readX(i - 1) <= readX(i) + 1e-5, `本地相机 +100X 排序应 x 升序（第 ${i} 项）`);
        }

        component.update(0.001, new Vector3(-90, 0, 0));
        for (let i = 1; i < component.emitter.aliveCount; i++) {
            assert.ok(readX(i - 1) >= readX(i) - 1e-5, `本地相机 -100X 排序应 x 降序（第 ${i} 项）`);
        }
    } finally {
        component.destroy();
        entity.destroy();
        teardownFakeGPU();
    }
});

test('ParticleSystem：从视口相机注入排序位置', () => {
    setupFakeGPU();
    const component = new ParticleEmitterComponent({
        autoPlay: false,
        capacity: 16,
        maxParticles: 16,
        seed: 13,
        shape: PARTICLE_EMITTER_SHAPE.LINE,
        shapeSize: new Vector3(10, 0, 0),
        speedMin: 0,
        speedMax: 0,
        gravity: new Vector3(0, 0, 0),
        lifetimeMin: 10,
        lifetimeMax: 10,
        fixedStep: 0,
        maxDelta: 10,
        sortMode: PARTICLE_SORT_MODE.CAMERA,
    }, {
        autoFlush: false,
    });
    const scene = new Scene({});
    const cameraEntity = new Entity('sort-camera');
    cameraEntity.addComponent(new PerspectiveCameraComponent({
        fovInRadian: Math.PI / 2,
        aspect: 1,
        near: 0.1,
        far: 100,
    }));
    cameraEntity.transformComponent.position = new Vector3(110, 0, 0);
    scene.add(cameraEntity);

    const emitterEntity = new Entity('sort-emitter');
    emitterEntity.addComponent(component);
    emitterEntity.transformComponent.position = new Vector3(10, 0, 0);
    scene.add(emitterEntity);
    updateWorldMatrices(scene.rootEntities);
    try {
        component.burst(12);
        const system = new ParticleSystem();
        system.update(0.001, scene.rootEntities, 12345, { camera: cameraEntity } as never);
        const floats = component.emitter.buffer.floats;
        const readX = (slot: number): number => floats[
            slot * PARTICLE_INSTANCE_FLOATS + PARTICLE_FLOAT_OFFSET.POSITION
        ];
        for (let i = 1; i < component.emitter.aliveCount; i++) {
            assert.ok(readX(i - 1) <= readX(i) + 1e-5, `系统注入相机后应本地 +100X 排序（第 ${i} 项）`);
        }
    } finally {
        component.destroy();
        scene.destroy();
        teardownFakeGPU();
    }
});

test('ParticleGpuEmitterComponent：朝向材质联动与相机排序告警', () => {
    setupFakeGPU();
    let component!: InstanceType<typeof ParticleGpuEmitterComponent>;
    const warnings = captureWarnings(() => {
        component = new ParticleGpuEmitterComponent({
            name: 'gpu-step3',
            emissionRate: 4,
            lifetimeMin: 1,
            lifetimeMax: 1,
            billboardMode: PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH,
            velocityStretch: 2,
            sortMode: PARTICLE_SORT_MODE.CAMERA,
        });
    });
    try {
        assert.ok(warnings.some(item => item.includes('sortMode')), 'GPU 后端应告警 sortMode 不支持');
        assert.equal(component.particleMaterial.billboardMode, PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH);
        assert.equal(component.particleMaterial.velocityStretch, 2);
    } finally {
        component.destroy();
        teardownFakeGPU();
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
        console.error(`\n粒子 Step 3 测试失败：${failed}/${tests.length}`);
        process.exit(1);
    }
    console.log(`\n粒子 Step 3 测试通过：${tests.length}/${tests.length}`);
})();
