import { Renderer } from "../renderer";
import { Viewport } from "../viewport";
import {
    PASS_NAME,
    PASS_PRIORITY,
    COMPONENT_TYPE,
    MAX_SHADOW_CAST_LIGHTS,
    DEPTH_COMPARE_MODE,
    CULL_MODE,
    TOPOLOGY,
    ENTRY_POINT,
    FORMAT,
    VERTEX_FORMAT,
    VERTEX_ATTRIBUTE_LOCATION,
    BUFFER_TYPE,
    MAX_SHADOW_CUBE_FACES,
    MAX_SHADOW_TEXTURE_LAYERS,
    MAX_SHADOW_CASCADES,
    MAX_BONES,
    SKELETON_BINDING_INDEX,
    LIGHT_TYPE
} from "../../constant";
import { RenderPass } from "./render-pass";
import { DirectionalLightComponent } from "../../light/directional-light-component";
import { PointLightComponent } from "../../light/point-light-component";
import { SpotLightComponent } from "../../light/spot-light-component";
import { Matrix44 } from "../../math/matrix44";
import * as Algebra from "../../math/algebra";
import { GraphicComponent } from "../../graphic/graphic-component";
import { getGPUDevice } from '../gpu-device-provider';
import { GPURenderPipelineResource } from "../resource/gpu-render-pipeline-resource";
import { GPUBindGroupLayoutResource } from "../resource/gpu-bind-group-layout-resource";
import { ResourceManager } from "../resource/resource-manager";
import { ShaderManager } from "../../shader/shader-manager";
import { ShaderPublic } from "../../shader/shader-public";
import { ShaderLibrary } from "../../shader/shader-library";
import { ShaderPreprocessor } from "../../shader/shader-preprocessor";
import { AbstractMeshGeometry } from "../../geometry/abstract-mesh-geometry";
import type { MaterialShadowShaderSource } from "../../material/material-shadow";
import type { AbstractMaterial } from "../../material/abstract-material";
import { Entity } from "../entity";
import { Vector3 } from "../../math/vector3";
import { RenderableGeometry } from "../../geometry/renderable-geometry";
import { AbstractGeometry } from "../../geometry/abstract-geometry";
import { SkinnedMeshGeometry } from "../../geometry/skinned-mesh-geometry";
import { INSTANCE_SHADER_KEYS } from "../../geometry/instance-buffer";
import { SkeletonComponent } from "../../animation/skeleton-component";
import { isLayerVisible } from "../../layer";
import { TransformComponent } from "../transform-component";
import { ShadowTaskCollector, ShadowCasterItem, ShadowTask } from '../render/shadow-task-collector';
import { LightSystem } from '../system/light-system';
import { AbstractCameraComponent } from "../../camera/abstract-camera-component";
import { BACK, DOWN, FRONT, Geometry, LEFT, ORIGIN, RIGHT, UP } from "../../math/geometry";
import { Frustum } from "../../math/frustum";
import { AbstractLightComponent } from "../../light/abstract-light-component";
import { Aabb } from "../../math/aabb";
import { PerspectiveCameraComponent } from "../../camera/perspective-camera-component";
import { Stats } from "../../util/stats";
import { RENDER_STATS_TYPE } from "../render/render-stats";

interface ShadowUniformRingItem {
    buffer: GPUBuffer;
    bindGroup: GPUBindGroup;
    capacity: number;
}

interface ShadowCasterBinding {
    pipeline?: GPURenderPipeline;
    skeletonBindGroup?: GPUBindGroup;
    vertexBuffers?: GPUBuffer[];
}

/**
 * 选出本帧的投影灯。
 *
 * 必须从 `selectedLights`（主渲染已选中的灯）里挑，保证 **投影灯 ⊆ 选中灯**，
 * 否则会出现"某盏灯没参与着色、却投出了阴影"。
 *
 * 退化路径：手动驱动系统且未调用 `updateSelection()` 时回落到 `currentLights`，
 * 避免出现"完全没有阴影"这种更糟的表现。
 */
function resolveShadowLights(lightSystem: LightSystem): AbstractLightComponent[] {
    const source = lightSystem.selectedLights.length > 0
        ? lightSystem.selectedLights
        : lightSystem.currentLights;

    const casters: AbstractLightComponent[] = [];
    for (let i = 0; i < source.length; i++) {
        if (source[i].castShadow) casters.push(source[i]);
    }

    const taken = Math.min(casters.length, MAX_SHADOW_CAST_LIGHTS);
    if (casters.length > taken) {
        Stats.frameAccumulate(RENDER_STATS_TYPE.SHADOW_LIGHT_DROPPED, casters.length - taken);
    }
    if (taken === casters.length) return casters;
    casters.length = taken;
    return casters;
}

/**
 * 阴影 Pass：为投射阴影的灯光渲染阴影贴图（方向光级联 / 点光 cube / 聚光灯透视）。
 *
 * @remarks
 * 早于几何 Pass 执行；阴影任务按视口隔离，避免多视口重复编译 / 覆盖阴影图。
 *
 * 阴影投射使用双面渲染（`cullMode = none`，深度测试保留最近表面）：若只渲染背面，
 * 遮挡体与接收面接触处的存储深度余量趋近于 0，微小的 bias / 法线偏移就会导致接触阴影漏光（peter-panning）。
 *
 * 支持材质自定义阴影覆盖（`AbstractMaterial.getShadowShaderSource` / `ShaderMaterial.shadow`）：
 * 自定义阴影管线按材质阴影签名 + 几何顶点布局签名 + define 组合缓存，复用既有阴影绑定组
 * （group 0 动态阴影矩阵、group 1 骨骼）与完整几何顶点布局；未提供或创建失败时回退标准阴影管线。
 *
 * **多材质子网格**：
 * - 无 `subMeshes` 或全部子网格材质均为标准阴影时：仍只提交一次完整索引范围的阴影绘制；
 * - 任一子网格材质提供自定义阴影时：按子网格拆分 `ShadowCasterItem`，使用对应材质阴影管线与
 *   `firstIndex / indexCount / baseVertex` 范围；同组件子网格共享同一动态 uniform 槽位；
 * - 阴影 AABB / 级联范围继续使用组件 `localAabb`。
 * @group 渲染管
 */
export class ShadowPass extends RenderPass {
    public readonly name = PASS_NAME.SHADOW;
    public readonly priority = PASS_PRIORITY.SHADOW;

    private _shadowPipelineRes: GPURenderPipelineResource | null = null;
    private _bindLayoutRes: GPUBindGroupLayoutResource | null = null;
    private _skinnedPipelineCache = new Map<string, GPURenderPipelineResource>();
    /** 实例化阴影管线缓存：按顶点布局签名区分（基础槽位 + 实例槽位） */
    private _instancedPipelineCache = new Map<string, GPURenderPipelineResource>();
    /** 自定义阴影管线缓存：按材质阴影签名 + 几何布局签名 + define 组合区分 */
    private _customShadowPipelineCache = new Map<string, GPURenderPipelineResource>();
    /** 自定义阴影管线创建失败的缓存键（避免每帧重复创建与刷屏） */
    private _failedCustomShadowKeys = new Set<string>();
    private _skinnedBindLayoutRes: GPUBindGroupLayoutResource | null = null;
    private _skinnedBindGroups = new Map<GPUBuffer, GPUBindGroup>();
    private _shaderPublic = new ShaderPublic();

    private readonly UNIFORM_ALIGNMENT = 256;
    /** 每个环槽位最多容纳的 float 数（256 字节 / 4） */
    private static readonly FLOATS_PER_SLOT = 64;
    /**
     * 环形缓冲按"帧在飞"倍数扩容。
     * 写入发生在 CPU（prepare）阶段，而 submit 之后的 GPU 可能仍在读取上一帧的槽位；
     * 只按单帧任务数开环会在跨帧时覆盖仍在使用的 uniform。
     */
    private static readonly FRAMES_IN_FLIGHT = 3;
    private readonly RING_CAPACITY = MAX_SHADOW_TEXTURE_LAYERS * ShadowPass.FRAMES_IN_FLIGHT;
    private _uniformRingPool: (ShadowUniformRingItem | null)[] = [];
    private _ringCursor = 0;
    /** 复用的 MVP staging 数组，避免每个阴影任务每帧分配 Float32Array */
    private _mvpScratch = new Float32Array(0);

    private ensurePipeline(renderer: Renderer): void {
        if (this._shadowPipelineRes) return;

        this._shaderPublic.set(AbstractGeometry.POSITION_LOCATION_KEY, AbstractGeometry.POSITION_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.UV_LOCATION_KEY, AbstractMeshGeometry.UV_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.NORMAL_LOCATION_KEY, AbstractMeshGeometry.NORMAL_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.TANGENT_LOCATION_KEY, AbstractMeshGeometry.TANGENT_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.COLOR_LOCATION_KEY, AbstractMeshGeometry.COLOR_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.UV2_LOCATION_KEY, AbstractMeshGeometry.UV2_LOCATION);
        this._shaderPublic.set(SkinnedMeshGeometry.JOINTS_LOCATION_KEY, SkinnedMeshGeometry.JOINTS_LOCATION);
        this._shaderPublic.set(SkinnedMeshGeometry.WEIGHTS_LOCATION_KEY, SkinnedMeshGeometry.WEIGHTS_LOCATION);
        this._shaderPublic.set(INSTANCE_SHADER_KEYS.MATRIX_0, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_0);
        this._shaderPublic.set(INSTANCE_SHADER_KEYS.MATRIX_1, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_1);
        this._shaderPublic.set(INSTANCE_SHADER_KEYS.MATRIX_2, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_2);
        this._shaderPublic.set(INSTANCE_SHADER_KEYS.MATRIX_3, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_3);
        this._shaderPublic.set(INSTANCE_SHADER_KEYS.COLOR, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_COLOR);

        this._bindLayoutRes = new GPUBindGroupLayoutResource({
            entries: [
                {
                    binding: 0,
                    visibility: GPUShaderStage.VERTEX,
                    buffer: {
                        type: BUFFER_TYPE.UNIFORM,
                        hasDynamicOffset: true,
                        minBindingSize: this.UNIFORM_ALIGNMENT,
                    }
                }
            ]
        });
        this._skinnedBindLayoutRes = new GPUBindGroupLayoutResource({
            entries: [
                {
                    binding: SKELETON_BINDING_INDEX.BONES,
                    visibility: GPUShaderStage.VERTEX,
                    buffer: {
                        type: BUFFER_TYPE.UNIFORM,
                        minBindingSize: MAX_BONES * 16 * 4
                    }
                }
            ]
        });
        const pipeLayout = getGPUDevice().createPipelineLayout({
            bindGroupLayouts: [this._bindLayoutRes.layout]
        });
        const shadowCode = ShaderManager.get(["shadow/vertex", "shadow/fragment"], [], this._shaderPublic);
        const mod = getGPUDevice().createShaderModule({ label: "shadow", code: shadowCode });
        this._shadowPipelineRes = new GPURenderPipelineResource({
            label: "shadow",
            layout: pipeLayout,
            vertex: {
                module: mod, entryPoint: ENTRY_POINT.VERTEX, buffers: [
                    {
                        arrayStride: 12,
                        attributes: [
                            {
                                shaderLocation: 0,
                                offset: 0,
                                format: VERTEX_FORMAT.FLOAT32X3
                            }
                        ]
                    }
                ]
            },
            fragment: undefined,
            primitive: { topology: TOPOLOGY.TRIANGLE_LIST, cullMode: CULL_MODE.NONE },
            depthStencil: {
                depthWriteEnabled: true,
                depthCompare: DEPTH_COMPARE_MODE.LESS,
                format: FORMAT.DEPTH_32_FLOAT,
                depthBias: 2,
                depthBiasSlopeScale: 1.2,
            },
            multisample: { count: 1 },
        });
    }

    /**
     * 获取（或创建）蒙皮阴影管线。
     * 顶点布局直接基于几何体真实槽位顺序生成，只保留 position/joints/weights 属性，
     * 其余槽位保留为空，避免阴影着色器声明未使用的 uv/normal/tangent 输入。
     */
    private getSkinnedShadowPipeline(geometry: SkinnedMeshGeometry): GPURenderPipeline | null {
        if (!this._bindLayoutRes || !this._skinnedBindLayoutRes) return null;

        const sourceLayouts = geometry.getVertexBufferLayouts();
        const cacheKey = sourceLayouts.map(layout => {
            const attrs = Array.from(layout.attributes).map(attr => `${attr.shaderLocation}-${attr.offset}-${attr.format}`).join(',');
            return `${layout.stepMode ?? 'vertex'}:${layout.arrayStride}:${attrs}`;
        }).join('|');

        let pipelineRes = this._skinnedPipelineCache.get(cacheKey);
        if (!pipelineRes) {
            const buffers: GPUVertexBufferLayout[] = sourceLayouts.map(layout => {
                const used = Array.from(layout.attributes).filter(attr =>
                    attr.shaderLocation === AbstractGeometry.POSITION_LOCATION ||
                    attr.shaderLocation === SkinnedMeshGeometry.JOINTS_LOCATION ||
                    attr.shaderLocation === SkinnedMeshGeometry.WEIGHTS_LOCATION
                );
                return used.length > 0
                    ? { stepMode: layout.stepMode, arrayStride: layout.arrayStride, attributes: used }
                    : { stepMode: layout.stepMode, arrayStride: layout.arrayStride, attributes: [] };
            });

            const pipeLayout = getGPUDevice().createPipelineLayout({
                bindGroupLayouts: [this._bindLayoutRes.layout, this._skinnedBindLayoutRes.layout]
            });
            const shadowCode = ShaderManager.get(["shadow/vertex", "shadow/fragment"], ["USE_SKINNING"], this._shaderPublic);
            const mod = getGPUDevice().createShaderModule({ label: "shadow-skinned", code: shadowCode });
            pipelineRes = new GPURenderPipelineResource({
                label: "shadow-skinned",
                layout: pipeLayout,
                vertex: {
                    module: mod, entryPoint: ENTRY_POINT.VERTEX, buffers
                },
                fragment: undefined,
                primitive: { topology: TOPOLOGY.TRIANGLE_LIST, cullMode: CULL_MODE.NONE },
                depthStencil: {
                    depthWriteEnabled: true,
                    depthCompare: DEPTH_COMPARE_MODE.LESS,
                    format: FORMAT.DEPTH_32_FLOAT,
                    depthBias: 2,
                    depthBiasSlopeScale: 1.2,
                },
                multisample: { count: 1 },
            });
            this._skinnedPipelineCache.set(cacheKey, pipelineRes);
        }
        return pipelineRes.pipeline;
    }

    /**
     * 获取（或创建）实例化阴影管线。
     *
     * 与蒙皮阴影管线同一思路：顶点布局基于"基础几何体 + 实例槽"的真实顺序生成，
     * 只保留 position 与实例矩阵 4 列属性；其余槽位保留空 attributes 占位，
     * 以满足 WebGPU"buffer 数组必须覆盖到最高使用槽位"的要求。
     * 缓存键包含完整布局签名，因此不同基础几何体/是否带颜色会各自复用。
     */
    private getInstancedShadowPipeline(renderable: RenderableGeometry): GPURenderPipeline | null {
        if (!this._bindLayoutRes) return null;

        const sourceLayouts = renderable.getVertexBufferLayouts();
        const cacheKey = sourceLayouts.map(layout => {
            const attrs = Array.from(layout.attributes).map(attr => `${attr.shaderLocation}-${attr.offset}-${attr.format}`).join(',');
            return `${layout.stepMode ?? 'vertex'}:${layout.arrayStride}:${attrs}`;
        }).join('|');

        let pipelineRes = this._instancedPipelineCache.get(cacheKey);
        if (!pipelineRes) {
            const isInstanceMatrixLocation = (location: number): boolean =>
                location >= VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_0 &&
                location <= VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_3;

            const buffers: GPUVertexBufferLayout[] = sourceLayouts.map(layout => {
                const used = Array.from(layout.attributes).filter(attr =>
                    attr.shaderLocation === AbstractGeometry.POSITION_LOCATION ||
                    isInstanceMatrixLocation(attr.shaderLocation)
                );
                return {
                    stepMode: layout.stepMode,
                    arrayStride: layout.arrayStride,
                    attributes: used
                };
            });

            const pipeLayout = getGPUDevice().createPipelineLayout({
                bindGroupLayouts: [this._bindLayoutRes.layout]
            });
            const shadowCode = ShaderManager.get(["shadow/vertex", "shadow/fragment"], ["USE_INSTANCING"], this._shaderPublic);
            const mod = getGPUDevice().createShaderModule({ label: "shadow-instanced", code: shadowCode });
            pipelineRes = new GPURenderPipelineResource({
                label: "shadow-instanced",
                layout: pipeLayout,
                vertex: {
                    module: mod, entryPoint: ENTRY_POINT.VERTEX, buffers
                },
                fragment: undefined,
                primitive: { topology: TOPOLOGY.TRIANGLE_LIST, cullMode: CULL_MODE.NONE },
                depthStencil: {
                    depthWriteEnabled: true,
                    depthCompare: DEPTH_COMPARE_MODE.LESS,
                    format: FORMAT.DEPTH_32_FLOAT,
                    depthBias: 2,
                    depthBiasSlopeScale: 1.2,
                },
                multisample: { count: 1 },
            });
            this._instancedPipelineCache.set(cacheKey, pipelineRes);
        }
        return pipelineRes.pipeline;
    }

    private _collectShadowGeometryDefines(renderable: RenderableGeometry, useSkinning: boolean): string[] {
        const defines: string[] = [];
        if (renderable.isInstanced) {
            defines.push('USE_INSTANCING');
            if (renderable.hasInstanceColor) defines.push('USE_INSTANCE_COLOR');
        } else if (useSkinning) {
            defines.push('USE_SKINNING');
        }
        if (renderable.hasVertexColors) defines.push('USE_VERTEX_COLOR');
        if (renderable.hasTangents) defines.push('USE_TANGENT');
        if (renderable.hasUv2 === true) defines.push('USE_UV2');
        return defines;
    }

    private _formatGpuError(error: unknown): string {
        if (error && typeof error === 'object' && 'message' in error) {
            const message = (error as { message?: unknown }).message;
            if (typeof message === 'string' && message.length > 0) return message;
        }
        return String(error);
    }

    private _reportCustomShadowFailure(
        material: AbstractMaterial,
        source: MaterialShadowShaderSource,
        defines: readonly string[],
        message: string
    ): void {
        console.error(
            `[ShadowPass] 自定义阴影管线创建失败\n` +
            `材质: ${material.constructor.name} name="${material.name}" id=${material.id}\n` +
            `阴影签名: ${source.signature}\n` +
            `defines: [${defines.join(', ')}]\n` +
            `错误: ${message}`
        );
    }

    /**
     * 获取（或创建）自定义阴影管线。
     *
     * 复用阴影 Pass 既有绑定组（group 0 阴影矩阵动态 UBO / group 1 骨骼）与完整几何顶点布局；
     * 管线缓存键包含材质阴影签名、几何布局签名、蒙皮状态与合并后 define 列表。
     * 创建失败（同步异常或异步 GPU 校验错误）时记录可读诊断、缓存失败键并返回 `null`，
     * 调用方回退到标准阴影管线。
     */
    private getCustomShadowPipeline(
        renderable: RenderableGeometry,
        source: MaterialShadowShaderSource,
        useSkinning: boolean,
        material: AbstractMaterial
    ): GPURenderPipeline | null {
        if (!this._bindLayoutRes) return null;
        if (useSkinning && !this._skinnedBindLayoutRes) return null;

        const sourceLayouts = renderable.getVertexBufferLayouts();
        const layoutSignature = sourceLayouts.map(layout => {
            const attrs = Array.from(layout.attributes).map(attr => `${attr.shaderLocation}-${attr.offset}-${attr.format}`).join(',');
            return `${layout.stepMode ?? 'vertex'}:${layout.arrayStride}:${attrs}`;
        }).join('|');

        const combinedDefines: string[] = [];
        const pushDefine = (define: string): void => {
            if (combinedDefines.indexOf(define) === -1) combinedDefines.push(define);
        };
        for (const define of this._collectShadowGeometryDefines(renderable, useSkinning)) pushDefine(define);
        for (const define of source.defines) pushDefine(define);
        const defineKey = combinedDefines.slice().sort().join(',');
        const cacheKey = `${source.signature}_${useSkinning ? 'sk' : 'ns'}_${layoutSignature}_${defineKey}`;

        if (this._failedCustomShadowKeys.has(cacheKey)) return null;
        const cached = this._customShadowPipelineCache.get(cacheKey);
        if (cached) return cached.pipeline;

        ShaderManager.initialize();
        let vertexRaw = source.vertexShader;
        if (vertexRaw === undefined) {
            vertexRaw = ShaderLibrary.getShaderSource('shadow/vertex');
            if (vertexRaw === undefined) {
                this._failedCustomShadowKeys.add(cacheKey);
                this._reportCustomShadowFailure(material, source, combinedDefines, '缺少引擎标准阴影顶点着色器 shadow/vertex');
                return null;
            }
        }
        const rawSource = source.fragmentShader !== undefined
            ? `${vertexRaw}\n${source.fragmentShader}`
            : vertexRaw;
        const code = ShaderPreprocessor.process(rawSource, new Set(combinedDefines), this._shaderPublic);

        const device = getGPUDevice();
        const canScopeErrors = typeof device.pushErrorScope === 'function' && typeof device.popErrorScope === 'function';
        if (canScopeErrors) device.pushErrorScope('validation');
        let pipelineRes: GPURenderPipelineResource | null = null;
        try {
            const module = device.createShaderModule({
                label: `MaterialShadow:${material.name}`,
                code,
            });
            const pipeLayout = device.createPipelineLayout({
                bindGroupLayouts: useSkinning
                    ? [this._bindLayoutRes.layout, this._skinnedBindLayoutRes!.layout]
                    : [this._bindLayoutRes.layout],
            });
            const desc: GPURenderPipelineDescriptor = {
                label: `MaterialShadow:${material.name}`,
                layout: pipeLayout,
                vertex: {
                    module,
                    entryPoint: ENTRY_POINT.VERTEX,
                    buffers: sourceLayouts,
                },
                fragment: source.fragmentShader !== undefined
                    ? { module, entryPoint: ENTRY_POINT.FRAGMENT, targets: [] }
                    : undefined,
                primitive: { topology: TOPOLOGY.TRIANGLE_LIST, cullMode: CULL_MODE.NONE },
                depthStencil: {
                    depthWriteEnabled: true,
                    depthCompare: DEPTH_COMPARE_MODE.LESS,
                    format: FORMAT.DEPTH_32_FLOAT,
                    depthBias: 2,
                    depthBiasSlopeScale: 1.2,
                },
                multisample: { count: 1 },
            };
            pipelineRes = new GPURenderPipelineResource(desc);
            this._customShadowPipelineCache.set(cacheKey, pipelineRes);
        } catch (error) {
            if (canScopeErrors) {
                void device.popErrorScope().catch(() => { });
            }
            this._failedCustomShadowKeys.add(cacheKey);
            this._reportCustomShadowFailure(material, source, combinedDefines, this._formatGpuError(error));
            return null;
        }
        const created = pipelineRes;
        if (canScopeErrors) {
            void device.popErrorScope().then(error => {
                if (!error) return;
                this._failedCustomShadowKeys.add(cacheKey);
                if (this._customShadowPipelineCache.get(cacheKey) === created) {
                    this._customShadowPipelineCache.delete(cacheKey);
                }
                ResourceManager.instance.release(created);
                this._reportCustomShadowFailure(material, source, combinedDefines, this._formatGpuError(error));
            }).catch(() => { });
        }
        return created.pipeline;
    }

    private getSkeletonShadowBindGroup(skeleton: SkeletonComponent): GPUBindGroup | null {
        if (!this._skinnedBindLayoutRes) return null;
        const buffer = skeleton.bufferResource.buffer;
        let bindGroup = this._skinnedBindGroups.get(buffer);
        if (!bindGroup) {
            bindGroup = getGPUDevice().createBindGroup({
                layout: this._skinnedBindLayoutRes.layout,
                entries: [{ binding: SKELETON_BINDING_INDEX.BONES, resource: { buffer } }]
            });
            this._skinnedBindGroups.set(buffer, bindGroup);
        }
        return bindGroup;
    }

    private _lightView = new Matrix44();
    private _lightProj = new Matrix44();
    private _mvp = new Matrix44();
    private _lightPos = new Vector3();
    private _lightTarget = new Vector3();
    private _lightDirection = new Vector3();
    private _faceDirections = [RIGHT, LEFT, UP, DOWN, FRONT, BACK];
    private _faceUps = [DOWN, DOWN, FRONT, BACK, DOWN, DOWN];
    private _shadowViewProjects: Matrix44[] = [];

    public prepare(renderer: Renderer, viewport?: Viewport): void {
        this.ensurePipeline(renderer);
        if (!viewport) return;
        const scene = viewport.scene;
        const lightSystem = viewport.lightSystem;
        const shadowLights = resolveShadowLights(lightSystem);

        if (shadowLights.length === 0 || !this._shadowPipelineRes) {
            lightSystem.clearShadowEntries();
            return;
        }

        const cameraEntity = viewport.camera;
        const cameraComp = cameraEntity.getComponent<AbstractCameraComponent>(COMPONENT_TYPE.CAMERA)!;
        cameraComp.updateMatrices();
        const cameraFrustum = cameraComp.frustum;

        const shadowEntities = this.collectShadowEntities(scene.rootEntities, cameraComp.layerMask);
        const visibleReceivers = this.filterEntitiesByCameraFrustum(shadowEntities.receivers, cameraFrustum);
        if (visibleReceivers.length === 0) {
            lightSystem.clearShadowEntries();
            return;
        }

        const allCasters = shadowEntities.casters;

        lightSystem.clearShadowEntries();

        // 按灯具类型估算本次需要的阴影层数，一次性分配阴影图。
        // 惰性分配：无投影灯场景不会创建真实阴影图（默认 1024²×24 曾约 96 MiB/视口）。
        let estimatedLayers = 0;
        for (const shadowLight of shadowLights) {
            if (shadowLight.lightType === LIGHT_TYPE.DIRECTIONAL) {
                estimatedLayers += (shadowLight as DirectionalLightComponent).cascadeCount;
            } else if (shadowLight.lightType === LIGHT_TYPE.POINT) {
                estimatedLayers += MAX_SHADOW_CUBE_FACES;
            } else if (shadowLight.lightType === LIGHT_TYPE.SPOT) {
                estimatedLayers += 1;
            }
        }
        lightSystem.ensureShadowLayers(estimatedLayers);

        let nextLayer = 0;
        let shadowViewProjIndex = 0;
        for (let lightIndex = 0; lightIndex < shadowLights.length && nextLayer < MAX_SHADOW_TEXTURE_LAYERS; lightIndex++) {
            const light = shadowLights[lightIndex];
            switch (light.lightType) {
                case LIGHT_TYPE.DIRECTIONAL:
                    {
                        const dirLight = light as DirectionalLightComponent;
                        const cascadeCount = dirLight.cascadeCount;
                        if (nextLayer + cascadeCount > MAX_SHADOW_TEXTURE_LAYERS) break;

                        const perspectiveCamera = cameraComp instanceof PerspectiveCameraComponent ? cameraComp : null;
                        const effectiveCascadeCount = perspectiveCamera ? cascadeCount : 1;
                        const splitDistances = perspectiveCamera
                            ? this.computeCascadeSplits(perspectiveCamera.near, perspectiveCamera.far, effectiveCascadeCount, dirLight.cascadeSplitLambda)
                            : [1000];
                        const cascadeCorners = perspectiveCamera
                            ? this.computeCascadeFrustumCorners(perspectiveCamera, splitDistances)
                            : [];

                        const lightView = this._lightView;
                        const lightPos = Algebra.MultiplyScalar(dirLight.direction, -1e6, this._lightPos);
                        Algebra.LookAtMat44(lightPos, ORIGIN, UP, lightView);

                        const casters = this.filterRelevantCasters(allCasters, visibleReceivers, lightView);
                        if (casters.length === 0) continue;

                        for (let cascadeIndex = 0; cascadeIndex < effectiveCascadeCount; cascadeIndex++) {
                            const lightProj = this._lightProj;
                            let orthoParam: Aabb;
                            if (effectiveCascadeCount === 1) {
                                orthoParam = this.computeLightSpaceOrtho(lightView, visibleReceivers, casters, dirLight, dirLight.minimizeByOnlyCaster);
                            } else if (perspectiveCamera && cascadeCorners.length === effectiveCascadeCount) {
                                orthoParam = this.computeCascadeOrtho(lightView, cascadeCorners[cascadeIndex], dirLight, lightSystem.shadowMapSize, visibleReceivers.concat(casters));
                            } else {
                                orthoParam = this.computeLightSpaceOrtho(lightView, visibleReceivers, casters, dirLight, dirLight.minimizeByOnlyCaster);
                            }
                            Algebra.MakeOrtho(orthoParam.minX, orthoParam.maxX, orthoParam.minY, orthoParam.maxY, orthoParam.minZ, orthoParam.maxZ, lightProj);
                            this._shadowViewProjects[shadowViewProjIndex] = this._shadowViewProjects[shadowViewProjIndex] ?? new Matrix44();
                            const shadowViewProj = this._shadowViewProjects[shadowViewProjIndex++];
                            Algebra.MultiplyMat44(lightProj, lightView, shadowViewProj);

                            const layerIndex = nextLayer++;
                            const internalSplits = splitDistances.slice(1, effectiveCascadeCount);
                            const texelWorldSize = (orthoParam.maxX - orthoParam.minX) / lightSystem.shadowMapSize;
                            lightSystem.addShadowEntity(
                                shadowViewProj,
                                dirLight.shadowBias,
                                dirLight,
                                effectiveCascadeCount,
                                internalSplits,
                                texelWorldSize
                            );

                            const shadowTask = this.compileShadowCasterTask(lightSystem, light, layerIndex, shadowViewProj, casters, viewport.id);
                            ShadowTaskCollector.add(shadowTask);
                        }
                    }
                    break;
                case LIGHT_TYPE.POINT:
                    {
                        if (nextLayer + MAX_SHADOW_CUBE_FACES > MAX_SHADOW_TEXTURE_LAYERS) continue;

                        const pointLight = light as PointLightComponent;
                        const lightPos = pointLight.getWorldPosition(this._lightPos);
                        const faceDirections = this._faceDirections;
                        const faceUps = this._faceUps;

                        const casters = this.filterCastersByLightRange(allCasters, lightPos, pointLight.range);
                        if (casters.length === 0) continue;

                        for (let faceIndex = 0; faceIndex < MAX_SHADOW_CUBE_FACES; faceIndex++) {
                            const lightView = this._lightView;
                            const target = Algebra.Add(lightPos, faceDirections[faceIndex], this._lightTarget);
                            Algebra.LookAtMat44(lightPos, target, faceUps[faceIndex], lightView);

                            const lightProj = this._lightProj;
                            const near = 0.05;
                            const far = pointLight.range;
                            Algebra.MakePerspective(Math.PI * 0.5, 1, near, far, lightProj);
                            this._shadowViewProjects[shadowViewProjIndex] = this._shadowViewProjects[shadowViewProjIndex] ?? new Matrix44();
                            const shadowViewProj = this._shadowViewProjects[shadowViewProjIndex++];
                            Algebra.MultiplyMat44(lightProj, lightView, shadowViewProj);

                            const layerIndex = nextLayer++;
                            lightSystem.addShadowEntity(shadowViewProj, pointLight.shadowBias, pointLight);

                            const shadowTask = this.compileShadowCasterTask(lightSystem, pointLight, layerIndex, shadowViewProj, casters, viewport.id);
                            ShadowTaskCollector.add(shadowTask);
                        }
                    }
                    break;
                case LIGHT_TYPE.SPOT:
                    {
                        if (nextLayer + 1 > MAX_SHADOW_TEXTURE_LAYERS) continue;

                        const spotLight = light as SpotLightComponent;
                        const lightPos = spotLight.getWorldPosition(this._lightPos);
                        const direction = spotLight.getWorldDirection(this._lightDirection);
                        const casters = this.filterCastersByLightRange(allCasters, lightPos, spotLight.range);
                        if (casters.length === 0) continue;

                        const lightView = this._lightView;
                        const target = Algebra.Add(lightPos, direction, this._lightTarget);
                        const up = Math.abs(direction.y) > 0.999 ? FRONT : UP;
                        Algebra.LookAtMat44(lightPos, target, up, lightView);

                        const lightProj = this._lightProj;
                        // 聚光灯透视深度范围大（默认 range 12）时，固定 near=0.05 会把深度精度压在远平面附近，
                        // 导致 shadowBias 吃掉大部分阴影；按最近投射者收紧 near 平面。
                        const casterBounds = this.computeLightSpaceBounds(casters, lightView);
                        let near = 0.05;
                        if (casterBounds) {
                            const depthPadding = Math.max((casterBounds.maxZ - casterBounds.minZ) * 0.05, 0.05);
                            const nearest = -casterBounds.maxZ - depthPadding;
                            if (Number.isFinite(nearest) && nearest > near) {
                                near = nearest;
                            }
                        }
                        const far = Math.max(spotLight.range, near + 0.01);
                        const outerAngle = spotLight.effectiveOuterAngle;
                        const fov = Math.min(outerAngle * 2, Math.PI - 1e-3);
                        Algebra.MakePerspective(fov, 1, near, far, lightProj);
                        this._shadowViewProjects[shadowViewProjIndex] = this._shadowViewProjects[shadowViewProjIndex] ?? new Matrix44();
                        const shadowViewProj = this._shadowViewProjects[shadowViewProjIndex++];
                        Algebra.MultiplyMat44(lightProj, lightView, shadowViewProj);

                        const layerIndex = nextLayer++;
                        lightSystem.addShadowEntity(shadowViewProj, spotLight.shadowBias, spotLight);

                        const shadowTask = this.compileShadowCasterTask(lightSystem, spotLight, layerIndex, shadowViewProj, casters, viewport.id);
                        ShadowTaskCollector.add(shadowTask);
                    }
                    break;
            }
        }

    }

    private computeCascadeSplits(near: number, far: number, cascadeCount: number, lambda: number): number[] {
        const splits = [near];
        const count = Math.max(1, Math.min(MAX_SHADOW_CASCADES, cascadeCount));
        for (let i = 1; i < count; i++) {
            const ratio = i / count;
            const logarithmic = near * Math.pow(far / near, ratio);
            const uniform = near + (far - near) * ratio;
            splits.push(logarithmic * lambda + uniform * (1 - lambda));
        }
        splits.push(far);
        return splits;
    }

    private _cameraPos = new Vector3();
    private _right = new Vector3();
    private _up = new Vector3();
    private _forward = new Vector3();
    private _cascadeCorners: Vector3[][] = [];

    private computeCascadeFrustumCorners(camera: PerspectiveCameraComponent, splits: number[]): Vector3[][] {
        const inverseView = camera.inverseViewMatrix.elements;
        const cameraPos = this._cameraPos.set(inverseView[12], inverseView[13], inverseView[14]);
        const right = this._right.set(inverseView[0], inverseView[1], inverseView[2]);
        const up = this._up.set(inverseView[4], inverseView[5], inverseView[6]);
        const forward = this._forward.set(-inverseView[8], -inverseView[9], -inverseView[10]);
        const tanHalfFov = Math.tan(camera.fov * 0.5);
        const cCorners: Vector3[][] = this._cascadeCorners;

        for (let cascade = 0; cascade < splits.length - 1; cascade++) {
            cCorners[cascade] = cCorners[cascade] ?? [];
            const pCorners: Vector3[] = cCorners[cascade];
            for (let planeIndex = 0; planeIndex < 2; planeIndex++) {
                const distance = planeIndex === 0 ? splits[cascade] : splits[cascade + 1];
                const halfHeight = tanHalfFov * distance;
                const halfWidth = halfHeight * camera.aspect;
                for (const xSign of [-1, 1]) {
                    for (const ySign of [-1, 1]) {
                        const idx = planeIndex * 4 + (xSign === -1 ? 0 : 1) * 2 + (ySign === -1 ? 0 : 1);
                        pCorners[idx] = pCorners[idx] ?? new Vector3();
                        Algebra.Set3(pCorners[idx],
                            cameraPos.x + forward.x * distance + right.x * halfWidth * xSign + up.x * halfHeight * ySign,
                            cameraPos.y + forward.y * distance + right.y * halfWidth * xSign + up.y * halfHeight * ySign,
                            cameraPos.z + forward.z * distance + right.z * halfWidth * xSign + up.z * halfHeight * ySign);
                    }
                }
            }
        }
        return cCorners;
    }

    private _lightPoint = new Vector3();
    private _cascadeOrtho = new Aabb();

    private computeCascadeOrtho(lightView: Matrix44, corners: Vector3[], light: DirectionalLightComponent, shadowMapSize: number, shadowMeshes: GraphicComponent[]): Aabb {
        let minX = 1e10, maxX = -1e10;
        let minY = 1e10, maxY = -1e10;
        let minZ = 1e10, maxZ = -1e10;

        const updateBounds = (worldPoint: Vector3) => {
            const lightPoint = Algebra.TransformVecByMat44(worldPoint, lightView, this._lightPoint);
            minX = Math.min(minX, lightPoint.x); maxX = Math.max(maxX, lightPoint.x);
            minY = Math.min(minY, lightPoint.y); maxY = Math.max(maxY, lightPoint.y);
            minZ = Math.min(minZ, lightPoint.z); maxZ = Math.max(maxZ, lightPoint.z);
        };

        for (const corner of corners) updateBounds(corner);

        for (const mesh of shadowMeshes) {
            const entity = mesh.entity;
            if (!entity || !entity.enabled) continue;
            const transform = entity.getComponent<TransformComponent>(COMPONENT_TYPE.TRANSFORM)!;
            const aabb = mesh.localAabb;

            Algebra.Set3(this._corners[0], aabb.minX, aabb.minY, aabb.minZ);
            Algebra.Set3(this._corners[1], aabb.maxX, aabb.minY, aabb.minZ);
            Algebra.Set3(this._corners[2], aabb.minX, aabb.maxY, aabb.minZ);
            Algebra.Set3(this._corners[3], aabb.maxX, aabb.maxY, aabb.minZ);
            Algebra.Set3(this._corners[4], aabb.minX, aabb.minY, aabb.maxZ);
            Algebra.Set3(this._corners[5], aabb.maxX, aabb.minY, aabb.maxZ);
            Algebra.Set3(this._corners[6], aabb.minX, aabb.maxY, aabb.maxZ);
            Algebra.Set3(this._corners[7], aabb.maxX, aabb.maxY, aabb.maxZ);

            for (const corner of this._corners) {
                Algebra.TransformVecByMat44(corner, transform.worldMatrix, corner);
                const lightPoint = Algebra.TransformVecByMat44(corner, lightView, this._lightPoint);
                minZ = Math.min(minZ, lightPoint.z); maxZ = Math.max(maxZ, lightPoint.z);
            }
        }

        const centerX = (minX + maxX) * 0.5;
        const centerY = (minY + maxY) * 0.5;
        let halfX = (maxX - minX) * 0.525;
        let halfY = (maxY - minY) * 0.525;
        halfX = Math.max(halfX, 0.01);
        halfY = Math.max(halfY, 0.01);

        const texelX = halfX * 2 / shadowMapSize;
        const texelY = halfY * 2 / shadowMapSize;
        const snappedCenterX = Math.round(centerX / texelX) * texelX;
        const snappedCenterY = Math.round(centerY / texelY) * texelY;

        const depthPadding = Math.max((maxZ - minZ) * 0.05, 0.5);
        const near = Math.max(0.01, -maxZ - depthPadding);
        let far = -minZ + depthPadding + light.shadowDepthOffset;
        far = Math.max(far, near + 0.01);
        return this._cascadeOrtho.set(snappedCenterX - halfX, snappedCenterY - halfY, near,
            snappedCenterX + halfX, snappedCenterY + halfY, far);
    }

    private _resolveShadowBinding(
        renderable: RenderableGeometry,
        material: AbstractMaterial,
        entity: Entity,
        shadowSource: MaterialShadowShaderSource | null
    ): ShadowCasterBinding | null {
        let pipeline: GPURenderPipeline | undefined;
        let skeletonBindGroup: GPUBindGroup | undefined;
        let vertexBuffers: GPUBuffer[] | undefined;

        if (renderable.isInstanced) {
            if (shadowSource) {
                const customPipeline = this.getCustomShadowPipeline(renderable, shadowSource, false, material);
                if (customPipeline) {
                    pipeline = customPipeline;
                    vertexBuffers = renderable.vertexBuffers.map(vb => vb.gpuBuffer!);
                }
            }
            if (!pipeline) {
                // 实例批：按布局签名复用实例阴影管线，并绑定"基础槽位 + 实例槽位"
                pipeline = this.getInstancedShadowPipeline(renderable) ?? undefined;
                if (!pipeline) return null;
                vertexBuffers = renderable.vertexBuffers.map(vb => vb.gpuBuffer!);
            }
            return { pipeline, skeletonBindGroup, vertexBuffers };
        }

        const skeletonComp = entity.getComponentInHierarchy<SkeletonComponent>(COMPONENT_TYPE.SKELETON);
        const useSkinning = renderable.isSkinned && !!skeletonComp?.enabled;
        if (shadowSource) {
            const customPipeline = this.getCustomShadowPipeline(renderable, shadowSource, useSkinning, material);
            if (customPipeline) {
                if (!useSkinning) {
                    pipeline = customPipeline;
                    vertexBuffers = renderable.vertexBuffers.map(vb => vb.gpuBuffer!);
                } else {
                    const skelBind = this.getSkeletonShadowBindGroup(skeletonComp!);
                    if (skelBind) {
                        pipeline = customPipeline;
                        skeletonBindGroup = skelBind;
                        vertexBuffers = renderable.vertexBuffers.map(vb => vb.gpuBuffer!);
                    }
                }
            }
        }
        if (!pipeline && useSkinning) {
            const skinnedPipeline = this.getSkinnedShadowPipeline(renderable as SkinnedMeshGeometry);
            const skinnedBindGroup = this.getSkeletonShadowBindGroup(skeletonComp!);
            if (skinnedPipeline && skinnedBindGroup) {
                pipeline = skinnedPipeline;
                skeletonBindGroup = skinnedBindGroup;
                vertexBuffers = renderable.vertexBuffers.map(vb => vb.gpuBuffer!);
            }
        }
        return { pipeline, skeletonBindGroup, vertexBuffers };
    }

    private compileShadowCasterTask(lightSystem: LightSystem, light: AbstractLightComponent, layerIndex: number, shadowViewProj: Matrix44, casters: GraphicComponent[], viewportId: string): ShadowTask {
        const depthView = lightSystem.getShadowArrayLayerView(layerIndex);
        const ringItem = this.getRingResource(casters.length);
        const mvpMat = this._mvp;
        const slotFloats = ShadowPass.FLOATS_PER_SLOT;
        const requiredFloats = Math.ceil(ringItem.buffer.size / 4);
        if (this._mvpScratch.length < requiredFloats) {
            this._mvpScratch = new Float32Array(requiredFloats);
        }
        const mvpData = this._mvpScratch;
        const items: ShadowCasterItem[] = [];

        for (let i = 0; i < casters.length; i++) {
            const graphic = casters[i];
            const renderable = graphic.renderable;
            const indexBuffer = renderable.indexBuffer;
            if (!indexBuffer || (renderable.indexCount ?? 0) <= 0) continue;
            if (renderable.isInstanced && renderable.instanceCount === 0) continue;
            const entity = graphic.entity;
            if (!entity || !entity.enabled) continue;
            const transform = entity.getComponent<TransformComponent>(COMPONENT_TYPE.TRANSFORM)!;
            Algebra.MultiplyMat44(shadowViewProj, transform.worldMatrix, mvpMat);
            const offset = i * this.UNIFORM_ALIGNMENT;
            const floatOffset = offset / 4;
            // 槽位布局（256B）：0..15 mvp / 16..31 entity world / 32..47 lightViewProjection；
            // 标准阴影 shader 只读取前 64B，自定义阴影 shader 可使用完整矩阵。
            mvpData.set(mvpMat.elements, floatOffset);
            mvpData.set(transform.worldMatrix.elements, floatOffset + 16);
            mvpData.set(shadowViewProj.elements, floatOffset + 32);

            const vertexBuffer = renderable.vertexBuffers[0].gpuBuffer!;
            const indexBufferGpu = indexBuffer.gpuBuffer!;
            const indexFormat = indexBuffer.format;
            const instanceCount = renderable.isInstanced ? renderable.instanceCount : 1;
            const subMeshes = renderable.subMeshes;

            if (subMeshes && subMeshes.length > 0) {
                let hasCustomShadow = false;
                for (let s = 0; s < subMeshes.length; s++) {
                    const subMaterial = graphic.getMaterialAt(subMeshes[s].materialIndex);
                    if (subMaterial.getShadowShaderSource(renderable)) {
                        hasCustomShadow = true;
                        break;
                    }
                }
                if (hasCustomShadow) {
                    for (let s = 0; s < subMeshes.length; s++) {
                        const subMesh = subMeshes[s];
                        const subMaterial = graphic.getMaterialAt(subMesh.materialIndex);
                        const shadowSource = subMaterial.getShadowShaderSource(renderable);
                        const binding = this._resolveShadowBinding(renderable, subMaterial, entity, shadowSource);
                        if (!binding) continue;
                        items.push({
                            vertexBuffer,
                            indexBuffer: indexBufferGpu,
                            indexFormat,
                            indexCount: subMesh.indexCount,
                            firstIndex: subMesh.firstIndex,
                            baseVertex: subMesh.baseVertex ?? 0,
                            dynamicOffset: offset,
                            ...binding,
                            instanceCount,
                        });
                    }
                    continue;
                }
            }

            const material = graphic.material;
            const shadowSource = subMeshes && subMeshes.length > 0
                ? null
                : material.getShadowShaderSource(renderable);
            const binding = this._resolveShadowBinding(renderable, material, entity, shadowSource);
            if (!binding) continue;
            items.push({
                vertexBuffer,
                indexBuffer: indexBufferGpu,
                indexFormat,
                indexCount: indexBuffer.count,
                dynamicOffset: offset,
                ...binding,
                instanceCount,
            });
        }

        getGPUDevice().queue.writeBuffer(
            ringItem.buffer,
            0,
            mvpData,
            0,
            Math.min(casters.length, requiredFloats / slotFloats) * slotFloats
        );
        this._ringCursor = (this._ringCursor + 1) % this.RING_CAPACITY;

        return {
            light,
            arraySliceIndex: layerIndex,
            shadowViewProj,
            shadowMapSize: lightSystem.shadowMapSize,
            shadowBias: light.shadowBias,
            depthView,
            pipeline: this._shadowPipelineRes!.pipeline,
            bindGroup: ringItem.bindGroup,
            casters: items,
            viewportId
        };
    }

    private getRingResource(casterCount: number): ShadowUniformRingItem {
        let item = this._uniformRingPool[this._ringCursor];
        const requiredSize = casterCount * this.UNIFORM_ALIGNMENT;

        if (!item || item.capacity < casterCount) {
            if (item) {
                item.buffer.destroy();
            }

            const buffer = getGPUDevice().createBuffer({
                size: requiredSize,
                usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
            });

            const bindGroup = getGPUDevice().createBindGroup({
                layout: this._bindLayoutRes!.layout,
                entries: [{
                    binding: 0, resource: {
                        buffer,
                        size: this.UNIFORM_ALIGNMENT
                    }
                }]
            });

            item = { buffer, bindGroup, capacity: casterCount };
            this._uniformRingPool[this._ringCursor] = item;
        }

        return item;
    }

    private filterCastersByLightRange(allCasters: GraphicComponent[], lightPos: Vector3, range: number): GraphicComponent[] {
        const out: GraphicComponent[] = [];
        const rangeSq = range * range;

        for (const caster of allCasters) {
            const entity = caster.entity;
            if (!entity || !entity.enabled) continue;
            const transform = entity.getComponent<TransformComponent>(COMPONENT_TYPE.TRANSFORM)!;
            const aabb = caster.localAabb;
            let minX = 1e10, minY = 1e10, minZ = 1e10;
            let maxX = -1e10, maxY = -1e10, maxZ = -1e10;

            Algebra.Set3(this._corners[0], aabb.minX, aabb.minY, aabb.minZ);
            Algebra.Set3(this._corners[1], aabb.maxX, aabb.minY, aabb.minZ);
            Algebra.Set3(this._corners[2], aabb.minX, aabb.maxY, aabb.minZ);
            Algebra.Set3(this._corners[3], aabb.maxX, aabb.maxY, aabb.minZ);
            Algebra.Set3(this._corners[4], aabb.minX, aabb.minY, aabb.maxZ);
            Algebra.Set3(this._corners[5], aabb.maxX, aabb.minY, aabb.maxZ);
            Algebra.Set3(this._corners[6], aabb.minX, aabb.maxY, aabb.maxZ);
            Algebra.Set3(this._corners[7], aabb.maxX, aabb.maxY, aabb.maxZ);

            for (const corner of this._corners) {
                Algebra.TransformVecByMat44(corner, transform.worldMatrix, corner);
                minX = Math.min(minX, corner.x); maxX = Math.max(maxX, corner.x);
                minY = Math.min(minY, corner.y); maxY = Math.max(maxY, corner.y);
                minZ = Math.min(minZ, corner.z); maxZ = Math.max(maxZ, corner.z);
            }

            const dx = lightPos.x < minX ? minX - lightPos.x : lightPos.x > maxX ? lightPos.x - maxX : 0;
            const dy = lightPos.y < minY ? minY - lightPos.y : lightPos.y > maxY ? lightPos.y - maxY : 0;
            const dz = lightPos.z < minZ ? minZ - lightPos.z : lightPos.z > maxZ ? lightPos.z - maxZ : 0;
            if (dx * dx + dy * dy + dz * dz <= rangeSq) out.push(caster);
        }
        return out;
    }

    /** 阴影实体收集的复用容器（每次 prepare 只遍历一次场景树） */
    private readonly _shadowEntityScratch: { receivers: GraphicComponent[]; casters: GraphicComponent[] } = {
        receivers: [],
        casters: []
    };

    /**
     * 一次遍历同时收集"接收阴影"和"投射阴影"的网格组件。
     *
     * 采集白名单固定为 MESH + LOD_MESH + INSTANCED_MESH + PARTICLE_MESH：
     *  - Points / BasePoints / BaseLine 不参与阴影，避免被误收集后缺少阴影管线；
     *  - 实例批 / CPU 网格粒子与普通网格使用同一套收集逻辑，包围体由组件侧 `localAabb` 提供；
     *  - LOD 网格与 `RenderSystem` 的收集白名单**必须成对**，
     *    漏加会导致 LOD 物体不投影；其包围体取全级别并集，故不随切级抖动。
     *  - receiver / caster 都按当前相机 `layerMask` 过滤：被相机排除的对象既不渲染也不参与阴影。
     */
    private collectShadowEntities(
        rootEntities: Entity[],
        cameraLayerMask: number
    ): { receivers: GraphicComponent[]; casters: GraphicComponent[] } {
        const result = this._shadowEntityScratch;
        result.receivers.length = 0;
        result.casters.length = 0;

        const traverse = (e: Entity) => {
            if (!e.enabled) return;
            const meshComp = e.getComponent<GraphicComponent>(COMPONENT_TYPE.MESH);
            const lodComp = e.getComponent<GraphicComponent>(COMPONENT_TYPE.LOD_MESH);
            const instancedComp = e.getComponent<GraphicComponent>(COMPONENT_TYPE.INSTANCED_MESH);
            const meshParticleComp = e.getComponent<GraphicComponent>(COMPONENT_TYPE.PARTICLE_MESH);
            const comp = meshComp ?? lodComp ?? instancedComp ?? meshParticleComp;
            if (comp && comp.enabled && isLayerVisible(comp.layerMask, cameraLayerMask)) {
                if (comp.receiveShadow) result.receivers.push(comp);
                if (comp.castShadow) result.casters.push(comp);
            }
            e.children.forEach(traverse);
        };
        rootEntities.forEach(traverse);
        return result;
    }

    private _corners = [new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3()];
    private _ortho = new Aabb();

    private computeLightSpaceOrtho(lightView: Matrix44, receivers: GraphicComponent[], casters: GraphicComponent[], light: AbstractLightComponent, minimize: boolean): Aabb {
        const shadowMeshes = minimize ? casters : receivers.concat(casters);
        const ot = this._ortho.set(1e10, 1e10, 1e10, -1e10, -1e10, -1e10);

        for (const mesh of shadowMeshes) {
            const entity = mesh.entity;
            if (!entity) continue;
            const tr = entity.getComponent<TransformComponent>(COMPONENT_TYPE.TRANSFORM)!;
            const aabb = mesh.localAabb;

            Algebra.Set3(this._corners[0], aabb.minX, aabb.minY, aabb.minZ);
            Algebra.Set3(this._corners[1], aabb.maxX, aabb.minY, aabb.minZ);
            Algebra.Set3(this._corners[2], aabb.minX, aabb.maxY, aabb.minZ);
            Algebra.Set3(this._corners[3], aabb.maxX, aabb.maxY, aabb.minZ);
            Algebra.Set3(this._corners[4], aabb.minX, aabb.minY, aabb.maxZ);
            Algebra.Set3(this._corners[5], aabb.maxX, aabb.minY, aabb.maxZ);
            Algebra.Set3(this._corners[6], aabb.minX, aabb.maxY, aabb.maxZ);
            Algebra.Set3(this._corners[7], aabb.maxX, aabb.maxY, aabb.maxZ);

            for (const corner of this._corners) {
                Algebra.TransformVecByMat44(corner, tr.worldMatrix, corner);
                Algebra.TransformVecByMat44(corner, lightView, corner);
                ot.set(Math.min(ot.minX, corner.x), Math.min(ot.minY, corner.y), Math.min(ot.minZ, corner.z),
                    Math.max(ot.maxX, corner.x), Math.max(ot.maxY, corner.y), Math.max(ot.maxZ, corner.z));
            }
        }

        const expandScale = 1.2;
        const centerX = (ot.minX + ot.maxX) * 0.5;
        const centerY = (ot.minY + ot.maxY) * 0.5;
        const halfW = ((ot.maxX - ot.minX) * 0.5) * expandScale;
        const halfH = ((ot.maxY - ot.minY) * 0.5) * expandScale;
        const depthPadding = Math.max((ot.maxZ - ot.minZ) * 0.05, 0.5);
        const near = Math.max(0.01, -ot.maxZ - depthPadding);
        let far = -ot.minZ + depthPadding + light.shadowDepthOffset;
        far = Math.max(far, near + 0.01);

        return ot.set(centerX - halfW, centerY - halfH, near, centerX + halfW, centerY + halfH, far);
    }

    private _halfExt = new Vector3();

    private filterEntitiesByCameraFrustum(allEntities: GraphicComponent[], frustum: Frustum): GraphicComponent[] {
        const out: GraphicComponent[] = [];
        for (const mesh of allEntities) {
            const entity = mesh.entity;
            if (!entity || !entity.enabled) continue;
            const tr = entity.getComponent<TransformComponent>(COMPONENT_TYPE.TRANSFORM)!;
            const aabb = mesh.localAabb;
            const halfExt = Algebra.Set3(this._halfExt, (aabb.maxX - aabb.minX) * 0.5, (aabb.maxY - aabb.minY) * 0.5, (aabb.maxZ - aabb.minZ) * 0.5);

            if (Geometry.aabbFrustumIntersect(tr.worldMatrix, halfExt, frustum)) {
                out.push(mesh);
            }
        }
        return out;
    }

    private lightSpaceBounds = new Aabb();

    private computeLightSpaceBounds(meshes: GraphicComponent[], lightView: Matrix44): Aabb | null {
        const ot = this.lightSpaceBounds.set(1e10, 1e10, 1e10, -1e10, -1e10, -1e10);
        let found = false;

        for (const mesh of meshes) {
            const entity = mesh.entity;
            if (!entity || !entity.enabled) continue;
            const tr = entity.getComponent<TransformComponent>(COMPONENT_TYPE.TRANSFORM)!;
            const aabb = mesh.localAabb;

            Algebra.Set3(this._corners[0], aabb.minX, aabb.minY, aabb.minZ);
            Algebra.Set3(this._corners[1], aabb.maxX, aabb.minY, aabb.minZ);
            Algebra.Set3(this._corners[2], aabb.minX, aabb.maxY, aabb.minZ);
            Algebra.Set3(this._corners[3], aabb.maxX, aabb.maxY, aabb.minZ);
            Algebra.Set3(this._corners[4], aabb.minX, aabb.minY, aabb.maxZ);
            Algebra.Set3(this._corners[5], aabb.maxX, aabb.minY, aabb.maxZ);
            Algebra.Set3(this._corners[6], aabb.minX, aabb.maxY, aabb.maxZ);
            Algebra.Set3(this._corners[7], aabb.maxX, aabb.maxY, aabb.maxZ);

            for (const corner of this._corners) {
                Algebra.TransformVecByMat44(corner, tr.worldMatrix, corner);
                Algebra.TransformVecByMat44(corner, lightView, corner);
                ot.set(Math.min(ot.minX, corner.x), Math.min(ot.minY, corner.y), Math.min(ot.minZ, corner.z),
                    Math.max(ot.maxX, corner.x), Math.max(ot.maxY, corner.y), Math.max(ot.maxZ, corner.z));
                found = true;
            }
        }

        if (!found) return null;
        return ot;
    }

    private filterRelevantCasters(allCasters: GraphicComponent[], visibleReceivers: GraphicComponent[], lightView: Matrix44): GraphicComponent[] {
        const receiverBounds = this.computeLightSpaceBounds(visibleReceivers, lightView);
        if (!receiverBounds) return [];

        const receiverWidth = receiverBounds.maxX - receiverBounds.minX;
        const receiverHeight = receiverBounds.maxY - receiverBounds.minY;
        const paddingX = Math.max(receiverWidth * 0.05, 0.5);
        const paddingY = Math.max(receiverHeight * 0.05, 0.5);
        const receiverMinX = receiverBounds.minX - paddingX;
        const receiverMaxX = receiverBounds.maxX + paddingX;
        const receiverMinY = receiverBounds.minY - paddingY;
        const receiverMaxY = receiverBounds.maxY + paddingY;

        const out: GraphicComponent[] = [];
        for (const caster of allCasters) {
            const casterBounds = this.computeLightSpaceBounds([caster], lightView);
            if (!casterBounds) continue;
            if (casterBounds.maxX < receiverMinX || casterBounds.minX > receiverMaxX) continue;
            if (casterBounds.maxY < receiverMinY || casterBounds.minY > receiverMaxY) continue;
            out.push(caster);
        }
        return out;
    }

    public render(renderer: Renderer, viewport: Viewport): void {
    }

    public destroy(): void {
        if (this._shadowPipelineRes) ResourceManager.instance.release(this._shadowPipelineRes);
        if (this._bindLayoutRes) ResourceManager.instance.release(this._bindLayoutRes);
        if (this._skinnedBindLayoutRes) ResourceManager.instance.release(this._skinnedBindLayoutRes);
        for (const pipelineRes of this._skinnedPipelineCache.values()) {
            ResourceManager.instance.release(pipelineRes);
        }
        this._skinnedPipelineCache.clear();
        for (const pipelineRes of this._instancedPipelineCache.values()) {
            ResourceManager.instance.release(pipelineRes);
        }
        this._instancedPipelineCache.clear();
        for (const pipelineRes of this._customShadowPipelineCache.values()) {
            ResourceManager.instance.release(pipelineRes);
        }
        this._customShadowPipelineCache.clear();
        this._failedCustomShadowKeys.clear();
        this._skinnedBindGroups.clear();
        this._shadowPipelineRes = null;
        this._bindLayoutRes = null;
        this._skinnedBindLayoutRes = null;

        for (const item of this._uniformRingPool) {
            if (item) {
                item.buffer.destroy();
            }
        }
        this._uniformRingPool = [];
        this._ringCursor = 0;
    }
}