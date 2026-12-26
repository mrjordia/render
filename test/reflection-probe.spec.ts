/// <reference types="node" />
/**
 * 动态反射 Step 3：ReflectionProbeComponent / ReflectionFaceCamera / 捕获选择与管线辅助测试。
 *
 * 覆盖：组件配置规范化与更新策略、探针目标生命周期、6 面视图矩阵与 cube 方向映射、
 * 镜像视图剔除翻转、捕获线性颜色管理、探针预算筛选，以及反射 mip 着色器注册。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import type { AbstractMaterial } from '../src/material/abstract-material';

const requireExtensions = require.extensions as unknown as Record<
    string,
    (module: { exports: unknown }, filename: string) => void
>;
requireExtensions['.wgsl'] = (module, filename) => {
    module.exports = readFileSync(filename, 'utf8');
};

const g = globalThis as unknown as Record<string, unknown>;
g.GPUTextureUsage = {
    COPY_SRC: 1,
    COPY_DST: 2,
    TEXTURE_BINDING: 4,
    STORAGE_BINDING: 8,
    RENDER_ATTACHMENT: 16,
};
g.GPUShaderStage = { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
g.GPUBufferUsage = {
    COPY_SRC: 4,
    COPY_DST: 8,
    INDEX: 16,
    VERTEX: 32,
    UNIFORM: 64,
    STORAGE: 128,
};

const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
const { ResourceManager } = require('../src/core/resource/resource-manager') as typeof import('../src/core/resource/resource-manager');
const { GPUTexturePool } = require('../src/core/render/gpu-texture-pool') as typeof import('../src/core/render/gpu-texture-pool');
const { Entity } = require('../src/core/entity') as typeof import('../src/core/entity');
const { ReflectionProbeComponent } = require('../src/reflection/reflection-probe-component') as typeof import('../src/reflection/reflection-probe-component');
const { ReflectionFaceCamera, computeReflectionFaceViewMatrix } = require('../src/reflection/reflection-face-camera') as typeof import('../src/reflection/reflection-face-camera');
const { selectReflectionProbesForCapture } = require('../src/reflection/reflection-probe-selection') as typeof import('../src/reflection/reflection-probe-selection');
const { ReflectionProbePass, resolveReflectionCaptureColorManagement } = require('../src/core/pass/reflection-probe-pass') as typeof import('../src/core/pass/reflection-probe-pass');
const { CameraSystem } = require('../src/core/system/camera-system') as typeof import('../src/core/system/camera-system');
const { resolveCullMode } = require('../src/core/render/pipeline-manager') as typeof import('../src/core/render/pipeline-manager');
const { ShaderManager } = require('../src/shader/shader-manager') as typeof import('../src/shader/shader-manager');
const {
    CUBE_FACE,
    CUBE_FACE_COUNT,
    MESH_MATERIAL_SIDE,
    CULL_MODE,
    DEPTH_COMPARE_MODE,
    TEXTURE_FORMAT,
} = require('../src/constant') as typeof import('../src/constant');
const { cubeFaceDirection } = require('../src/environment/pmrem') as typeof import('../src/environment/pmrem');
const { Matrix44 } = require('../src/math/matrix44') as typeof import('../src/math/matrix44');
const { Vector3 } = require('../src/math/vector3') as typeof import('../src/math/vector3');
const Algebra = require('../src/math/algebra') as typeof import('../src/math/algebra');
const { DEFAULT_COLOR_MANAGEMENT, COLOR_PIPELINE_MODE } = require('../src/color/color-management') as typeof import('../src/color/color-management');
const { Stats } = require('../src/util/stats') as typeof import('../src/util/stats');
const { RENDER_STATS_TYPE } = require('../src/core/render/render-stats') as typeof import('../src/core/render/render-stats');
type CubeFace = 0 | 1 | 2 | 3 | 4 | 5;
type ProbeComponent = InstanceType<typeof ReflectionProbeComponent>;

let nextId = 1;
const fakeDevice = {
    queue: {
        writeBuffer(): void { },
    },
    createTexture(): GPUTexture {
        const id = nextId++;
        return {
            createView(): GPUTextureView {
                return { id: nextId++ } as unknown as GPUTextureView;
            },
            destroy(): void { },
            label: `tex-${id}`,
        } as unknown as GPUTexture;
    },
    createBuffer(desc: GPUBufferDescriptor): GPUBuffer {
        return {
            size: desc.size,
            destroy(): void { },
        } as unknown as GPUBuffer;
    },
    createBindGroupLayout(): GPUBindGroupLayout {
        return { id: nextId++ } as unknown as GPUBindGroupLayout;
    },
    createBindGroup(): GPUBindGroup {
        return { id: nextId++ } as unknown as GPUBindGroup;
    },
    createSampler(): GPUSampler {
        return { id: nextId++ } as unknown as GPUSampler;
    },
    createShaderModule(): GPUShaderModule {
        return { id: nextId++ } as unknown as GPUShaderModule;
    },
    createPipelineLayout(): GPUPipelineLayout {
        return { id: nextId++ } as unknown as GPUPipelineLayout;
    },
    createRenderPipeline(): GPURenderPipeline {
        return { id: nextId++ } as unknown as GPURenderPipeline;
    },
} as unknown as GPUDevice;

function setupGpu(): void {
    nextId = 1;
    setGPUDeviceProvider(() => fakeDevice);
    GPUTexturePool.instance.clearAll();
}

function teardownGpu(): void {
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

function close(actual: number, expected: number, message: string, epsilon = 1e-4): void {
    assert.ok(
        Math.abs(actual - expected) < epsilon,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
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

test('ReflectionProbeComponent 默认配置、更新策略与世界坐标', () => {
    const probe = new ReflectionProbeComponent();
    assert.equal(probe.type, require('../src/constant').COMPONENT_TYPE.REFLECTION_PROBE);
    assert.equal(probe.resolution, 64);
    assert.equal(probe.near, 0.1);
    assert.equal(probe.far, 100);
    assert.equal(probe.layerMask, 0xFFFFFFFF);
    assert.equal(probe.updateMode, 'manual');
    assert.equal(probe.updateIntervalFrames, 1);
    assert.equal(probe.includeSkybox, true);
    assert.equal(probe.priority, 0);
    assert.equal(probe.hasCaptured, false);

    assert.equal(probe.shouldCapture(1), true, 'manual 首次应捕获');
    probe.markCaptured(1);
    assert.equal(probe.hasCaptured, true);
    assert.equal(probe.lastCaptureFrame, 1);
    assert.equal(probe.shouldCapture(2), false, 'manual 捕获后应等待 requestUpdate');
    probe.requestUpdate();
    assert.equal(probe.shouldCapture(2), true);
    probe.markCaptured(2);

    probe.updateMode = 'interval';
    probe.updateIntervalFrames = 3;
    probe.markCaptured(10);
    assert.equal(probe.shouldCapture(11), false);
    assert.equal(probe.shouldCapture(12), false);
    assert.equal(probe.shouldCapture(13), true, 'interval 到达帧间隔应重新捕获');

    probe.updateMode = 'every-frame';
    assert.equal(probe.shouldCapture(13), true);

    probe.enabled = false;
    assert.equal(probe.shouldCapture(14), false, '禁用探针不捕获');
    probe.enabled = true;

    const entity = new Entity('probe-entity');
    entity.transformComponent.position = new Vector3(1, 2, 3);
    entity.transformComponent.updateWorldMatrix();
    entity.addComponent(probe);
    assert.equal(probe.entity, entity);
    const world = probe.getWorldPosition();
    close(world.x, 1, '世界坐标 x');
    close(world.y, 2, '世界坐标 y');
    close(world.z, 3, '世界坐标 z');

    const normalized = captureWarnings(() => new ReflectionProbeComponent({
        resolution: -1,
        near: 0,
        far: -5,
        updateMode: 'bad' as never,
        updateIntervalFrames: 0,
        priority: Number.NaN,
        layerMask: 0,
    }));
    assert.equal(normalized.value.resolution, 64);
    assert.equal(normalized.value.near, 0.1);
    assert.equal(normalized.value.far, 100);
    assert.equal(normalized.value.updateMode, 'manual');
    assert.equal(normalized.value.updateIntervalFrames, 1);
    assert.equal(normalized.value.priority, 0);
    assert.equal(normalized.value.layerMask, 0);
    assert.equal(normalized.warnings.length, 6);
});

test('ReflectionProbeComponent 目标生命周期与分辨率 / 格式同步', () => {
    setupGpu();
    const probe = new ReflectionProbeComponent({ resolution: 16 });
    try {
        const target = probe.ensureTarget(true);
        assert.equal(target.faceSize, 16);
        assert.equal(target.colorFormat, TEXTURE_FORMAT.RGBA_16_FLOAT);
        assert.equal(target.mipLevelCount, 5);
        assert.equal(probe.reflectionTexture, target.texture);
        assert.equal(probe.target, target);

        probe.resolution = 8;
        assert.equal(target.faceSize, 8, '修改分辨率应同步到已有目标');
        assert.equal(target.mipLevelCount, 4);
        assert.equal(probe.reflectionTexture, target.texture);

        const fallbackTarget = probe.ensureTarget(false);
        assert.notEqual(fallbackTarget, target, '设备 HDR 能力变化应重建目标');
        assert.equal(fallbackTarget.colorFormat, TEXTURE_FORMAT.RGBA_8_UNORM);
        assert.equal(target.isDestroyed, true);

        probe.destroy();
        assert.equal(probe.target, null);
        assert.equal(probe.reflectionTexture, null);
    } finally {
        probe.destroy();
        teardownGpu();
    }
});

test('ReflectionFaceCamera 将 cubeFaceDirection 映射到正确 NDC 面坐标', () => {
    const camera = new ReflectionFaceCamera();
    const position = new Vector3(4, -3, 2);
    const ndc = new Vector3();
    const point = new Vector3();

    for (let face = 0; face < CUBE_FACE_COUNT; face++) {
        camera.configure(face as CubeFace, position, 0.1, 100, 0b1010);
        assert.equal(camera.layerMask, 0b1010);
        assert.equal(camera.near, 0.1);
        assert.equal(camera.far, 100);

        for (const [u, v] of [[-0.5, 0.25], [0.6, -0.4], [0.1, 0.1]]) {
            const dir = cubeFaceDirection(face as CubeFace, u, v);
            point.x = position.x + dir[0] * 2;
            point.y = position.y + dir[1] * 2;
            point.z = position.z + dir[2] * 2;
            Algebra.TransformVecByMat44(point, camera.viewProjectionMatrix, ndc);
            close(ndc.x, u, `face=${face} u`);
            close(ndc.y, v, `face=${face} v`);
        }
    }

    const mirror = computeReflectionFaceViewMatrix(CUBE_FACE.POSITIVE_X, position);
    const det = determinant44(mirror);
    assert.ok(det < 0, '反射面视图矩阵应为镜像（负行列式）');
    assert.throws(() => computeReflectionFaceViewMatrix(6 as CubeFace, position), /face 非法/);
    assert.throws(() => camera.configure(CUBE_FACE.POSITIVE_X as CubeFace, position, 0, 10), /near 非法/);
    assert.throws(() => camera.configure(CUBE_FACE.POSITIVE_X as CubeFace, position, 10, 10), /far 非法/);
});

test('resolveCullMode 在镜像捕获时交换前 / 背面剔除', () => {
    const front = { side: MESH_MATERIAL_SIDE.FRONT } as unknown as AbstractMaterial;
    const back = { side: MESH_MATERIAL_SIDE.BACK } as unknown as AbstractMaterial;
    const double = { side: MESH_MATERIAL_SIDE.DOUBLE } as unknown as AbstractMaterial;

    assert.equal(resolveCullMode(front), CULL_MODE.BACK);
    assert.equal(resolveCullMode(front, true), CULL_MODE.FRONT);
    assert.equal(resolveCullMode(back), CULL_MODE.FRONT);
    assert.equal(resolveCullMode(back, true), CULL_MODE.BACK);
    assert.equal(resolveCullMode(double, true), CULL_MODE.NONE);
});

test('捕获颜色管理强制线性 HDR 输出语义', () => {
    const ldr = { ...DEFAULT_COLOR_MANAGEMENT, mode: COLOR_PIPELINE_MODE.LDR_SRGB };
    const captured = resolveReflectionCaptureColorManagement(ldr);
    assert.equal(captured.mode, COLOR_PIPELINE_MODE.HDR);
    assert.equal(captured.exposure, ldr.exposure);
    assert.notEqual(captured, ldr);

    const hdr = { ...DEFAULT_COLOR_MANAGEMENT, mode: COLOR_PIPELINE_MODE.HDR };
    assert.equal(resolveReflectionCaptureColorManagement(hdr), hdr);
});

test('探针预算按优先级与距离筛选并统计丢弃数', () => {
    const camera = new Vector3(0, 0, 0);
    const make = (name: string, priority: number, _x: number): ProbeComponent => {
        const probe = new ReflectionProbeComponent({ name, priority });
        return probe;
    };
    const probes = [
        { probe: make('p0', 0, 1), position: new Vector3(1, 0, 0) },
        { probe: make('p1', 5, 10), position: new Vector3(10, 0, 0) },
        { probe: make('p2', 5, 2), position: new Vector3(2, 0, 0) },
        { probe: make('p3', 1, 3), position: new Vector3(3, 0, 0) },
        { probe: make('p4', 0, 0.5), position: new Vector3(0.5, 0, 0) },
        { probe: make('p5', -1, 0), position: new Vector3(0, 0, 0) },
    ];
    const result = selectReflectionProbesForCapture(probes, camera, 4);
    assert.equal(result.dropped, 2);
    assert.deepEqual(
        result.selected.map(c => c.probe.name),
        ['p2', 'p1', 'p3', 'p4'],
        'priority 降序，同优先级按距离升序'
    );
    assert.equal(selectReflectionProbesForCapture([], camera).dropped, 0);
    assert.equal(selectReflectionProbesForCapture(probes, camera, 10).dropped, 0);
    const zeroBudget = selectReflectionProbesForCapture(probes, camera, 0);
    assert.equal(zeroBudget.selected.length, 0, '剩余预算 0 时不应捕获任何探针');
    assert.equal(zeroBudget.dropped, probes.length);
});

test('ReflectionProbePass 编排 6 面捕获、天空与 mip 离线 Pass', () => {
    setupGpu();
    const cameraSystem = new CameraSystem();
    const pass = new ReflectionProbePass();
    try {
        const probeEntity = new Entity('probe-entity');
        probeEntity.transformComponent.position = new Vector3(1, 2, 3);
        probeEntity.transformComponent.updateWorldMatrix();
        const probe = new ReflectionProbeComponent({ resolution: 8, includeSkybox: true });
        probeEntity.addComponent(probe);

        const cameraEntity = new Entity('camera-entity');
        cameraEntity.transformComponent.position = new Vector3(0, 0, 5);
        cameraEntity.transformComponent.updateWorldMatrix();

        const cubeTexture = {
            getView: () => ({ id: nextId++ }) as unknown as GPUTextureView,
        };
        const scene = {
            queryEntities: () => [probeEntity],
            rootEntities: [probeEntity],
            config: {
                background: { type: 'cube', texture: cubeTexture },
                environment: null,
                environmentRotation: 0.5,
            },
        };
        const beginPasses: Array<Record<string, unknown>> = [];
        const fullscreenDraws: Array<Record<string, unknown>> = [];
        let endPassCount = 0;
        let captureCalls = 0;
        const queue = {
            enqueueBeginPass(desc: Record<string, unknown>): void {
                beginPasses.push(desc);
            },
            enqueueEndPass(): void {
                endPassCount++;
            },
            enqueueFullscreenDraw(data: Record<string, unknown>): void {
                fullscreenDraws.push(data);
            },
        };
        const viewport = {
            scene,
            camera: cameraEntity,
            commandQueue: queue,
            cameraSystem,
            depthOptions: {
                depthWriteEnabled: true,
                depthCompare: DEPTH_COMPARE_MODE.LESS,
            },
            effectiveColorManagement: {
                ...DEFAULT_COLOR_MANAGEMENT,
                mode: COLOR_PIPELINE_MODE.LDR_SRGB,
            },
            effectiveFog: null,
            renderSystem: {
                collectCaptureDrawCommands(): number {
                    captureCalls++;
                    return 0;
                },
            },
        };

        pass.render({ hdrSupported: true } as never, viewport as never);

        // resolution=8 -> mip 4 层（mip0 + 3 级降采样）
        const expectedMipPasses = 6 * 3;
        assert.equal(beginPasses.length, 6 + expectedMipPasses);
        assert.equal(endPassCount, 6 + expectedMipPasses);
        assert.equal(fullscreenDraws.length, 6 + expectedMipPasses, '6 次天空 + mip 降采样全屏绘制');
        assert.equal(captureCalls, 6);
        assert.equal(probe.hasCaptured, true);
        assert.equal(probe.lastCaptureFrame, 1);

        for (let i = 0; i < 6; i++) {
            assert.ok(beginPasses[i].colorView, `面 ${i} 应有颜色视图`);
            assert.ok(beginPasses[i].depthView, `面 ${i} 应有深度视图`);
            assert.equal(beginPasses[i].flipWinding, true);
            assert.equal(beginPasses[i].colorFormat, TEXTURE_FORMAT.RGBA_16_FLOAT);
            assert.equal(beginPasses[i].sampleCount, 1);
            assert.ok(beginPasses[i].shaderContext, '面捕获应指定线性 shader 上下文');
        }
        for (let i = 6; i < beginPasses.length; i++) {
            assert.equal(beginPasses[i].depthView, null, 'mip 降采样不需要深度附件');
            assert.ok(beginPasses[i].colorView);
        }

        const faceTarget = probe.target!;
        assert.equal(faceTarget.faceSize, 8);
        assert.equal(probe.ensureTarget(true), faceTarget, '同能力下目标应复用');
    } finally {
        pass.destroy();
        cameraSystem.destroy();
        teardownGpu();
    }
});

test('探针目标设备恢复后刷新深度视图并强制重新捕获', () => {
    setupGpu();
    const probe = new ReflectionProbeComponent({ resolution: 8 });
    try {
        const target = probe.ensureTarget(true);
        probe.markCaptured(1);
        assert.equal(probe.shouldCapture(2), false);

        const oldDepthView = target.getDepthView();
        assert.ok(oldDepthView);
        target.depthTextureResource!.recreate();
        assert.notEqual(
            target.getDepthView(),
            oldDepthView,
            '深度资源原地重建（ResourceManager.recreateAll 路径）后应刷新缓存视图'
        );

        const oldFaceView = target.texture.getFaceView(CUBE_FACE.POSITIVE_X, 0);
        const revisionBefore = target.texture.revision;
        target.recreate();
        assert.ok(target.texture.revision > revisionBefore, '设备恢复重建纹理应递增 revision');
        assert.notEqual(
            target.texture.getFaceView(CUBE_FACE.POSITIVE_X, 0),
            oldFaceView,
            '设备恢复后应刷新面视图缓存'
        );
        assert.equal(probe.shouldCapture(2), true, 'manual 探针在纹理重建后应重新捕获');
        probe.markCaptured(2);
        assert.equal(probe.shouldCapture(3), false, '捕获后恢复 manual 策略');
    } finally {
        probe.destroy();
        teardownGpu();
    }
});

test('ReflectionProbePass 同帧多视口去重、全局预算与统计', () => {
    setupGpu();
    const cameraSystem = new CameraSystem();
    const passA = new ReflectionProbePass();
    const passB = new ReflectionProbePass();
    const probes: ProbeComponent[] = [];
    let beginPassCount = 0;
    let captureCalls = 0;
    try {
        const entities: InstanceType<typeof Entity>[] = [];
        for (let i = 0; i < 6; i++) {
            const entity = new Entity(`probe-${i}`);
            entity.transformComponent.position = new Vector3(i + 1, 0, 0);
            entity.transformComponent.updateWorldMatrix();
            const probe = new ReflectionProbeComponent({
                name: `p${i}`,
                resolution: 8,
                includeSkybox: false,
                updateMode: 'every-frame',
                priority: i,
            });
            entity.addComponent(probe);
            probes.push(probe);
            entities.push(entity);
        }
        const cameraEntity = new Entity('camera-entity');
        cameraEntity.transformComponent.updateWorldMatrix();
        const scene = {
            queryEntities: () => entities,
            rootEntities: entities,
            config: { background: null, environment: null, environmentRotation: 0 },
        };
        const queue = {
            enqueueBeginPass(): void { beginPassCount++; },
            enqueueEndPass(): void { },
            enqueueFullscreenDraw(): void { },
        };
        const viewport = {
            scene,
            camera: cameraEntity,
            commandQueue: queue,
            cameraSystem,
            depthOptions: {
                depthWriteEnabled: true,
                depthCompare: DEPTH_COMPARE_MODE.LESS,
            },
            effectiveColorManagement: {
                ...DEFAULT_COLOR_MANAGEMENT,
                mode: COLOR_PIPELINE_MODE.LDR_SRGB,
            },
            effectiveFog: null,
            renderSystem: {
                collectCaptureDrawCommands(): number {
                    captureCalls++;
                    return 0;
                },
            },
        };
        const renderer = { hdrSupported: true, frameId: 1 };

        Stats.active(true);
        Stats.flushFrame();
        passA.render(renderer as never, viewport as never);
        const perProbePasses = 6 + 6 * 3;
        assert.equal(beginPassCount, 4 * perProbePasses, '单帧全局最多捕获 4 个探针');
        assert.equal(captureCalls, 4 * 6);
        assert.equal(Stats.getFrame(RENDER_STATS_TYPE.REFLECTION_PROBES_CAPTURED), 4);
        assert.equal(Stats.getFrame(RENDER_STATS_TYPE.REFLECTION_PROBES_DROPPED), 2);
        assert.equal(Stats.getFrame(RENDER_STATS_TYPE.REFLECTION_FACE_DRAWS), 24);
        assert.equal(Stats.getFrame(RENDER_STATS_TYPE.REFLECTION_MIP_DRAWS), 72);

        const passesAfterA = beginPassCount;
        const callsAfterA = captureCalls;
        passB.render(renderer as never, viewport as never);
        assert.equal(beginPassCount, passesAfterA, '同帧第二个视口不应重复捕获');
        assert.equal(captureCalls, callsAfterA);
        assert.equal(Stats.getFrame(RENDER_STATS_TYPE.REFLECTION_PROBES_CAPTURED), 4);
        assert.equal(Stats.getFrame(RENDER_STATS_TYPE.REFLECTION_PROBES_DROPPED), 2,
            '同一探针丢弃不应在多视口重复计数');

        // 下一帧帧号变化后允许重新捕获（every-frame）
        renderer.frameId = 2;
        Stats.flushFrame();
        passA.render(renderer as never, viewport as never);
        assert.equal(beginPassCount, passesAfterA + 4 * perProbePasses);
        assert.equal(Stats.getFrame(RENDER_STATS_TYPE.REFLECTION_PROBES_CAPTURED), 4);
    } finally {
        Stats.active(false);
        passA.destroy();
        passB.destroy();
        for (const probe of probes) probe.destroy();
        cameraSystem.destroy();
        teardownGpu();
    }
});

test('反射 mip 着色器已注册且包含线性降采样', () => {
    ShaderManager.initialize();
    assert.equal(ShaderManager.has('reflection/mip'), true);
    const code = ShaderManager.get(['reflection/mip'], []);
    assert.ok(code.includes('textureSampleLevel'));
    assert.ok(code.includes('vertexMain'));
    assert.ok(code.includes('fragmentMain'));
});

test('天空捕获着色器 NDC 与全屏三角形 uv 同向（无垂直翻转）', () => {
    ShaderManager.initialize();
    const code = ShaderManager.get(['skybox/fragment'], []);
    // uv = (clip + 1) / 2，NDC 必须取 uv * 2 - 1；1 - uv.y * 2 会把天空上下翻转，
    // 导致主天空盒倒立、探针 6 面天空相对几何镜像（反射球出现 ±Y 面分界台阶）。
    assert.ok(/input\.uv\s*\*\s*2\.0\s*-\s*1\.0/.test(code));
    assert.ok(!/1\.0\s*-\s*input\.uv\.y\s*\*\s*2\.0/.test(code));
});

function determinant44(matrix: InstanceType<typeof Matrix44>): number {
    const m = matrix.elements;
    return (
        m[0] * (m[5] * (m[10] * m[15] - m[11] * m[14]) - m[6] * (m[9] * m[15] - m[11] * m[13]) + m[7] * (m[9] * m[14] - m[10] * m[13]))
        - m[4] * (m[1] * (m[10] * m[15] - m[11] * m[14]) - m[2] * (m[9] * m[15] - m[11] * m[13]) + m[3] * (m[9] * m[14] - m[10] * m[13]))
        + m[8] * (m[1] * (m[6] * m[15] - m[7] * m[14]) - m[2] * (m[5] * m[15] - m[7] * m[13]) + m[3] * (m[5] * m[14] - m[6] * m[13]))
        - m[12] * (m[1] * (m[6] * m[11] - m[7] * m[10]) - m[2] * (m[5] * m[11] - m[7] * m[9]) + m[3] * (m[5] * m[10] - m[6] * m[9]))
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
    process.exit(1);
}

console.log(`reflection-probe: ${tests.length} tests passed`);
