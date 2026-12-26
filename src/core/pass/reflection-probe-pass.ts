import { Renderer } from '../renderer';
import { Viewport } from '../viewport';
import { RenderPass } from './render-pass';
import {
    ADDRESS_MODE,
    ATTACHMENT_LOAD_OP,
    ATTACHMENT_STORE_OP,
    COMPONENT_TYPE,
    CUBE_FACE,
    CUBE_FACE_COUNT,
    CULL_MODE,
    DEPTH_COMPARE_MODE,
    ENTRY_POINT,
    FILTER_MODE,
    PASS_NAME,
    PASS_PRIORITY,
    RENDER_COMMAND_TYPE,
    TOPOLOGY,
    VIEW_DIMENSION,
} from '../../constant';
import type { RenderPassDesc } from '../render/render-command';
import type { MaterialShaderContext } from '../../material/material-shader-context';
import type { CameraCaptureSlot } from '../system/camera-system';
import type { AbstractTexture } from '../../texture/abstract-texture';
import type { Entity } from '../entity';
import type { Nullable } from '../../util/nullable';
import type { FogConfig } from '../scene';
import {
    COLOR_PIPELINE_MODE,
    ResolvedColorManagementConfig,
} from '../../color/color-management';
import { TONE_MAPPING } from '../../color/tone-mapping';
import { packOutputUniform } from '../../color/output-uniform';
import { getGPUDevice } from '../gpu-device-provider';
import { ResourceManager } from '../resource/resource-manager';
import { GPUBindGroupLayoutResource } from '../resource/gpu-bind-group-layout-resource';
import { GPUBufferResource } from '../resource/gpu-buffer-resource';
import { GPURenderPipelineResource } from '../resource/gpu-render-pipeline-resource';
import { ShaderManager } from '../../shader/shader-manager';
import { RENDER_STATS_TYPE } from '../render/render-stats';
import { Stats } from '../../util/stats';
import { Matrix44 } from '../../math/matrix44';
import { Vector3 } from '../../math/vector3';
import * as Algebra from '../../math/algebra';
import { SKYBOX_UNIFORM_BYTES } from './skybox-pass';
import {
    ReflectionProbeComponent,
} from '../../reflection/reflection-probe-component';
import { ReflectionProbeTarget } from '../render/reflection-probe-target';
import { ReflectionFaceCamera } from '../../reflection/reflection-face-camera';
import {
    ReflectionProbeCandidate,
    selectReflectionProbesForCapture,
} from '../../reflection/reflection-probe-selection';
import { MAX_REFLECTION_PROBES } from '../../reflection/reflection-types';

interface ProbeCaptureResources {
    slots: CameraCaptureSlot[];
    camera: ReflectionFaceCamera;
    skyUniformBuffers: GPUBufferResource[] | null;
    skyUniformData: Float32Array[] | null;
    skyBindGroups: GPUBindGroup[] | null;
    skyCube: AbstractTexture | null;
}

interface ReflectionFrameState {
    frameId: number;
    capturedProbeIds: Set<string>;
    droppedProbeIds: Set<string>;
    capturedCount: number;
}

/** 同一 Renderer 同一帧内的探针捕获去重 / 全局预算状态。 */
const reflectionFrameStates = new WeakMap<object, ReflectionFrameState>();

const SKY_BIND_GROUP = 0;
const SKY_UNIFORM_BINDING = 0;
const SKY_CUBE_BINDING = 1;
const SKY_SAMPLER_BINDING = 2;
const MIP_TEXTURE_BINDING = 0;
const MIP_SAMPLER_BINDING = 1;

/**
 * 解析反射捕获使用的颜色管理配置。
 *
 * @remarks
 * 探针纹理始终按**线性辐射度**保存，避免在主视口做色调映射 / sRGB 编码后再次进入材质光照造成二次变换。
 * 因此捕获时强制使用 HDR 输出语义（`OUTPUT_HDR`，不执行曝光 / tone mapping / sRGB 编码）；
 * 设备不支持 HDR 目标时目标格式回退 `rgba8unorm`，但仍保持线性输出（超过 1 的值被目标格式钳制）。
 * @param source 视口生效颜色管理配置
 * @returns 强制为 HDR 模式的配置副本（输入已是 HDR 时返回原对象）
 * @group 反射
 */
export function resolveReflectionCaptureColorManagement(
    source: ResolvedColorManagementConfig
): ResolvedColorManagementConfig {
    if (source.mode === COLOR_PIPELINE_MODE.HDR) return source;
    return { ...source, mode: COLOR_PIPELINE_MODE.HDR };
}

/**
 * 动态反射探针 Pass：捕获场景到 cube 探针纹理并生成 mip 链。
 *
 * @remarks
 * **执行时机**：优先级 `PASS_PRIORITY.REFLECTION`（阴影 / 天空盒之后、几何之前）。
 * 捕获使用离线 RenderPass 块，`RenderCommandQueue.sortAndOptimize()` 会将它们与阴影块一起前置到主场景渲染之前。
 *
 * **6 面捕获**：
 * - 每个探针缓存 6 个 `CameraCaptureSlot`（共享主相机 BindGroupLayout、独立 UBO），
 *   保证同一帧内 6 个面的相机参数不会在提交前互相覆盖；
 * - 面相机由 {@link ReflectionFaceCamera} 按 `cubeFaceDirection` 约定生成镜像视图矩阵，
 *   因此面 Pass 设置 `flipWinding: true` 交换正反面剔除方向；
 * - 几何绘制复用 `RenderSystem.collectCaptureDrawCommands()`，只收集不透明网格 / 实例化 / LOD 对象，
 *   不累加主渲染统计，并跳过 `reflectionTexture` 指向当前探针纹理的材质，避免采样 / 附件反馈；
 * - `includeSkybox` 为 true 且场景存在背景 / 环境 cube 时，在每个面渲染前用天空盒全屏三角形填充线性天空；
 *   否则以黑色清屏。
 *
 * **mip 链**：mip 1..N-1 逐层、逐面通过全屏降采样离线 Pass 生成（线性过滤），
 * 不使用 `AbstractCubeTexture.generateMipmap()` 的独立队列提交，保证与主帧在同一命令编码内按序执行。
 *
 * **更新策略 / 预算 / 多视口去重**：仅捕获 `shouldCapture()` 为 true 的探针；预算按渲染帧全局计算，
 * 同一帧内多个视口共享场景时同一探针只捕获一次（后续视口直接跳过），各视口合计最多捕获
 * `MAX_REFLECTION_PROBES` 个；按 `priority` 降序、到当前视口相机距离升序筛选，
 * 被丢弃的探针计入 `REFLECTION_PROBES_DROPPED`（同帧多视口不重复计数）。
 *
 * **设备恢复**：纹理 `revision` 变化（设备丢失恢复 / 尺寸重建）会自动触发组件重新捕获，
 * 深度附件视图按 `GPUTextureResource.revision` 刷新；本 Pass 随视口重建，旧捕获槽位 / 管线随
 * `destroy()` 释放。完成捕获的探针纹理由组件持有，Pass 仅借用。
 * @group 渲染管
 */
export class ReflectionProbePass extends RenderPass {
    public readonly name = PASS_NAME.REFLECTION;
    public readonly priority = PASS_PRIORITY.REFLECTION;

    private _skyLayoutRes: Nullable<GPUBindGroupLayoutResource> = null;
    private _mipLayoutRes: Nullable<GPUBindGroupLayoutResource> = null;
    private _sampler: Nullable<GPUSampler> = null;
    private readonly _skyPipelines = new Map<string, GPURenderPipelineResource>();
    private readonly _mipPipelines = new Map<GPUTextureFormat, GPURenderPipelineResource>();
    private readonly _probeResources = new Map<string, ProbeCaptureResources>();
    private readonly _inverseViewProjection = new Matrix44();
    private readonly _cameraPosition = new Vector3();
    private _frameCounter = 0;

    public render(renderer: Renderer, viewport: Viewport): void {
        const rendererFrameId = (renderer as { frameId?: unknown }).frameId;
        const sharedFrame = typeof rendererFrameId === 'number'
            && Number.isFinite(rendererFrameId)
            && rendererFrameId > 0;
        const frameId = sharedFrame ? rendererFrameId : ++this._frameCounter;
        const frameState = sharedFrame
            ? getReflectionCaptureFrameState(renderer, frameId)
            : null;

        const allProbeIds = new Set<string>();
        const candidates: ReflectionProbeCandidate[] = [];
        const entities = viewport.scene.queryEntities({
            componentTypes: [COMPONENT_TYPE.REFLECTION_PROBE],
        });

        for (const entity of entities) {
            const probe = entity.getComponent<ReflectionProbeComponent>(COMPONENT_TYPE.REFLECTION_PROBE);
            if (!probe) continue;
            allProbeIds.add(probe.id);
            if (!probe.enabled || !isEntityActive(entity)) continue;
            if (frameState
                && (frameState.capturedProbeIds.has(probe.id) || frameState.droppedProbeIds.has(probe.id))) {
                continue;
            }
            if (!probe.shouldCapture(frameId)) continue;
            candidates.push({ probe, position: probe.getWorldPosition() });
        }

        if (candidates.length === 0) {
            this._cleanupStaleResources(allProbeIds);
            return;
        }

        this._readCameraPosition(viewport);
        const remainingBudget = frameState
            ? Math.max(0, MAX_REFLECTION_PROBES - frameState.capturedCount)
            : MAX_REFLECTION_PROBES;
        const selection = selectReflectionProbesForCapture(
            candidates,
            this._cameraPosition,
            remainingBudget
        );
        if (selection.dropped > 0) {
            Stats.frameAccumulate(RENDER_STATS_TYPE.REFLECTION_PROBES_DROPPED, selection.dropped);
            if (frameState) {
                const selectedIds = new Set(selection.selected.map(candidate => candidate.probe.id));
                for (const candidate of candidates) {
                    if (!selectedIds.has(candidate.probe.id)) {
                        frameState.droppedProbeIds.add(candidate.probe.id);
                    }
                }
            }
        }

        this._ensureResources();
        const captureColorManagement = resolveReflectionCaptureColorManagement(
            viewport.effectiveColorManagement
        );
        const captureShaderContext: MaterialShaderContext = Object.freeze({
            colorManagement: captureColorManagement,
            encodeOutput: false,
        });
        const backgroundCube = viewport.scene.config.background
            ? resolveBackgroundCube(viewport)
            : null;
        const fog = viewport.effectiveFog;

        for (const candidate of selection.selected) {
            this._captureProbe(
                renderer,
                viewport,
                candidate,
                backgroundCube,
                fog,
                captureColorManagement,
                captureShaderContext,
                frameId
            );
            if (frameState) {
                frameState.capturedProbeIds.add(candidate.probe.id);
                frameState.capturedCount++;
            }
        }

        this._cleanupStaleResources(allProbeIds);
    }

    public destroy(): void {
        for (const resources of this._probeResources.values()) {
            disposeProbeResources(resources);
        }
        this._probeResources.clear();
        for (const pipeline of this._skyPipelines.values()) {
            ResourceManager.instance.release(pipeline);
        }
        this._skyPipelines.clear();
        for (const pipeline of this._mipPipelines.values()) {
            ResourceManager.instance.release(pipeline);
        }
        this._mipPipelines.clear();
        if (this._skyLayoutRes) ResourceManager.instance.release(this._skyLayoutRes);
        if (this._mipLayoutRes) ResourceManager.instance.release(this._mipLayoutRes);
        this._skyLayoutRes = null;
        this._mipLayoutRes = null;
        this._sampler = null;
    }

    private _captureProbe(
        renderer: Renderer,
        viewport: Viewport,
        candidate: ReflectionProbeCandidate,
        backgroundCube: AbstractTexture | null,
        fog: Nullable<FogConfig>,
        captureColorManagement: ResolvedColorManagementConfig,
        captureShaderContext: MaterialShaderContext,
        frameId: number
    ): void {
        const probe = candidate.probe;
        const target = probe.ensureTarget(renderer.hdrSupported);
        const resources = this._ensureProbeResources(probe, viewport);
        const queue = viewport.commandQueue;

        for (let face = 0; face < CUBE_FACE_COUNT; face++) {
            resources.camera.configure(
                face as CUBE_FACE,
                candidate.position,
                probe.near,
                probe.far,
                probe.layerMask
            );
            resources.slots[face].updateData(resources.camera, fog, captureColorManagement);

            const desc = this._createFacePassDesc(target, face as CUBE_FACE, viewport, captureShaderContext);
            queue.enqueueBeginPass(desc, { isOfflinePass: true });
            Stats.frameAccumulate(RENDER_STATS_TYPE.REFLECTION_FACE_DRAWS, 1);

            if (probe.includeSkybox && backgroundCube) {
                this._enqueueSky(
                    viewport,
                    resources,
                    face as CUBE_FACE,
                    target,
                    backgroundCube
                );
            }

            viewport.renderSystem.collectCaptureDrawCommands(
                renderer,
                viewport.scene.rootEntities,
                viewport,
                {
                    camera: resources.camera,
                    cameraBinding: resources.slots[face],
                    layerMask: probe.layerMask,
                    passPriority: PASS_PRIORITY.REFLECTION,
                    opaqueOnly: true,
                    accumulateStats: false,
                    excludeReflectionTexture: target.texture,
                }
            );
            queue.enqueueEndPass();
        }

        this._enqueueMipChain(viewport, target);

        Stats.frameAccumulate(RENDER_STATS_TYPE.REFLECTION_PROBES_CAPTURED, 1);
        probe.markCaptured(frameId);
    }

    private _ensureProbeResources(
        probe: ReflectionProbeComponent,
        viewport: Viewport
    ): ProbeCaptureResources {
        let resources = this._probeResources.get(probe.id);
        if (!resources) {
            const slots: CameraCaptureSlot[] = [];
            for (let face = 0; face < CUBE_FACE_COUNT; face++) {
                slots.push(
                    viewport.cameraSystem.createCaptureSlot(
                        `ReflectionProbe_${probe.id}_Face${face}`
                    )
                );
            }
            resources = {
                slots,
                camera: new ReflectionFaceCamera(),
                skyUniformBuffers: null,
                skyUniformData: null,
                skyBindGroups: null,
                skyCube: null,
            };
            this._probeResources.set(probe.id, resources);
        }
        return resources;
    }

    private _createFacePassDesc(
        target: ReflectionProbeTarget,
        face: CUBE_FACE,
        viewport: Viewport,
        shaderContext: MaterialShaderContext
    ): RenderPassDesc {
        const size = target.faceSize;
        const depthOptions = viewport.depthOptions;
        return {
            renderTarget: null,
            colorLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
            colorStoreOp: ATTACHMENT_STORE_OP.STORE,
            depthLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
            depthStoreOp: ATTACHMENT_STORE_OP.STORE,
            stencilLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
            stencilStoreOp: ATTACHMENT_STORE_OP.DISCARD,
            clearColor: [0, 0, 0, 1],
            depthClearValue: 1,
            stencilClearValue: 0,
            depthWrite: depthOptions.depthWriteEnabled,
            depthCompare: depthOptions.depthCompare,
            viewportX: 0,
            viewportY: 0,
            viewportW: size,
            viewportH: size,
            attachmentWidth: size,
            attachmentHeight: size,
            depthOnly: false,
            depthStencilView: null,
            colorView: target.getFaceView(face, 0),
            colorFormat: target.colorFormat,
            sampleCount: 1,
            depthView: target.getDepthView(),
            depthFormat: target.depthFormat,
            shaderContext,
            depthOptions,
            flipWinding: true,
        };
    }

    private _enqueueMipChain(viewport: Viewport, target: ReflectionProbeTarget): void {
        const mipLevelCount = target.mipLevelCount;
        if (mipLevelCount <= 1) return;
        const pipeline = this._ensureMipPipeline(target.colorFormat);
        const faceSize = target.faceSize;
        for (let mip = 1; mip < mipLevelCount; mip++) {
            const mipSize = Math.max(1, Math.floor(faceSize / Math.pow(2, mip)));
            for (let face = 0; face < CUBE_FACE_COUNT; face++) {
                const sourceView = target.getFaceView(face as CUBE_FACE, mip - 1);
                const targetView = target.getFaceView(face as CUBE_FACE, mip);
                const bindGroup = getGPUDevice().createBindGroup({
                    layout: this._mipLayoutRes!.layout,
                    entries: [
                        { binding: MIP_TEXTURE_BINDING, resource: sourceView },
                        { binding: MIP_SAMPLER_BINDING, resource: this._sampler! },
                    ],
                });
                const desc: RenderPassDesc = {
                    renderTarget: null,
                    colorLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
                    colorStoreOp: ATTACHMENT_STORE_OP.STORE,
                    depthLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
                    depthStoreOp: ATTACHMENT_STORE_OP.DISCARD,
                    stencilLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
                    stencilStoreOp: ATTACHMENT_STORE_OP.DISCARD,
                    clearColor: [0, 0, 0, 1],
                    depthClearValue: 1,
                    stencilClearValue: 0,
                    depthWrite: false,
                    depthCompare: DEPTH_COMPARE_MODE.LESS,
                    viewportX: 0,
                    viewportY: 0,
                    viewportW: mipSize,
                    viewportH: mipSize,
                    attachmentWidth: mipSize,
                    attachmentHeight: mipSize,
                    depthOnly: false,
                    depthStencilView: null,
                    colorView: targetView,
                    colorFormat: target.colorFormat,
                    sampleCount: 1,
                    depthView: null,
                };
                viewport.commandQueue.enqueueBeginPass(desc, { isOfflinePass: true });
                viewport.commandQueue.enqueueFullscreenDraw({
                    type: RENDER_COMMAND_TYPE.FULLSCREEN_DRAW,
                    passPriority: PASS_PRIORITY.REFLECTION,
                    pipeline,
                    bindGroup,
                    viewportX: 0,
                    viewportY: 0,
                    viewportW: mipSize,
                    viewportH: mipSize,
                });
                viewport.commandQueue.enqueueEndPass();
                Stats.frameAccumulate(RENDER_STATS_TYPE.REFLECTION_MIP_DRAWS, 1);
            }
        }
    }

    private _enqueueSky(
        viewport: Viewport,
        resources: ProbeCaptureResources,
        face: CUBE_FACE,
        target: ReflectionProbeTarget,
        backgroundCube: AbstractTexture
    ): void {
        const buffers = this._ensureSkyUniformBuffers(resources);
        const device = getGPUDevice();
        if (!resources.skyBindGroups || resources.skyCube !== backgroundCube) {
            const cubeView = backgroundCube.getView();
            resources.skyBindGroups = [];
            for (let i = 0; i < CUBE_FACE_COUNT; i++) {
                resources.skyBindGroups.push(
                    device.createBindGroup({
                        layout: this._skyLayoutRes!.layout,
                        entries: [
                            {
                                binding: SKY_UNIFORM_BINDING,
                                resource: { buffer: buffers[i].buffer },
                            },
                            { binding: SKY_CUBE_BINDING, resource: cubeView },
                            { binding: SKY_SAMPLER_BINDING, resource: this._sampler! },
                        ],
                    })
                );
            }
            resources.skyCube = backgroundCube;
        }

        Algebra.InvertMat44(resources.camera.viewProjectionMatrix, this._inverseViewProjection);
        const data = resources.skyUniformData![face];
        data.fill(0);
        data.set(this._inverseViewProjection.elements, 0);
        const packed = packOutputUniform({
            ...viewport.effectiveColorManagement,
            exposure: 0,
            toneMapping: TONE_MAPPING.NONE,
            dither: false,
        });
        data[16] = packed[0];
        data[17] = packed[1];
        data[18] = packed[2] & ~1;
        data[19] = 0;
        data[20] = viewport.scene.config.environmentRotation;
        buffers[face].write(data, 0);

        const pipeline = this._ensureSkyPipeline(
            target.colorFormat,
            target.depthFormat,
            1
        );
        viewport.commandQueue.enqueueFullscreenDraw({
            type: RENDER_COMMAND_TYPE.FULLSCREEN_DRAW,
            passPriority: PASS_PRIORITY.REFLECTION,
            pipeline,
            bindGroup: resources.skyBindGroups[face],
            viewportX: 0,
            viewportY: 0,
            viewportW: target.faceSize,
            viewportH: target.faceSize,
        });
    }

    private _ensureSkyUniformBuffers(resources: ProbeCaptureResources): GPUBufferResource[] {
        if (resources.skyUniformBuffers) return resources.skyUniformBuffers;
        const buffers: GPUBufferResource[] = [];
        const data: Float32Array[] = [];
        for (let i = 0; i < CUBE_FACE_COUNT; i++) {
            const faceData = new Float32Array(SKYBOX_UNIFORM_BYTES / 4);
            data.push(faceData);
            buffers.push(
                new GPUBufferResource(
                    {
                        size: SKYBOX_UNIFORM_BYTES,
                        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
                    },
                    faceData
                )
            );
        }
        resources.skyUniformBuffers = buffers;
        resources.skyUniformData = data;
        return buffers;
    }

    private _ensureResources(): void {
        if (this._skyLayoutRes) return;
        const device = getGPUDevice();
        this._skyLayoutRes = new GPUBindGroupLayoutResource({
            entries: [
                {
                    binding: SKY_UNIFORM_BINDING,
                    visibility: GPUShaderStage.FRAGMENT,
                    buffer: { type: 'uniform' },
                },
                {
                    binding: SKY_CUBE_BINDING,
                    visibility: GPUShaderStage.FRAGMENT,
                    texture: { viewDimension: VIEW_DIMENSION.CUBE, sampleType: 'float' },
                },
                {
                    binding: SKY_SAMPLER_BINDING,
                    visibility: GPUShaderStage.FRAGMENT,
                    sampler: { type: 'filtering' },
                },
            ],
        });
        this._mipLayoutRes = new GPUBindGroupLayoutResource({
            entries: [
                {
                    binding: MIP_TEXTURE_BINDING,
                    visibility: GPUShaderStage.FRAGMENT,
                    texture: { viewDimension: VIEW_DIMENSION.TWO_D, sampleType: 'float' },
                },
                {
                    binding: MIP_SAMPLER_BINDING,
                    visibility: GPUShaderStage.FRAGMENT,
                    sampler: { type: 'filtering' },
                },
            ],
        });
        this._sampler = device.createSampler({
            magFilter: FILTER_MODE.LINEAR,
            minFilter: FILTER_MODE.LINEAR,
            mipmapFilter: FILTER_MODE.LINEAR,
            addressModeU: ADDRESS_MODE.CLAMP_TO_EDGE,
            addressModeV: ADDRESS_MODE.CLAMP_TO_EDGE,
            addressModeW: ADDRESS_MODE.CLAMP_TO_EDGE,
        });
    }

    private _ensureSkyPipeline(
        format: GPUTextureFormat,
        depthFormat: GPUTextureFormat,
        sampleCount: number
    ): GPURenderPipeline {
        const key = `${format}|${depthFormat}|msaa${sampleCount}`;
        const cached = this._skyPipelines.get(key);
        if (cached) return cached.pipeline;
        const device = getGPUDevice();
        const layout = device.createPipelineLayout({
            bindGroupLayouts: [this._skyLayoutRes!.layout],
        });
        const code = ShaderManager.get(['skybox/fragment'], []);
        const module = device.createShaderModule({ code, label: 'reflection-skybox' });
        const pipelineRes = new GPURenderPipelineResource({
            label: `reflection-skybox-${key}`,
            layout,
            vertex: { module, entryPoint: ENTRY_POINT.VERTEX },
            fragment: { module, entryPoint: ENTRY_POINT.FRAGMENT, targets: [{ format }] },
            primitive: { topology: TOPOLOGY.TRIANGLE_LIST, cullMode: CULL_MODE.NONE },
            depthStencil: {
                format: depthFormat,
                depthWriteEnabled: false,
                depthCompare: 'less-equal' as const,
            },
            multisample: { count: Math.max(1, Math.floor(sampleCount)) },
        });
        this._skyPipelines.set(key, pipelineRes);
        return pipelineRes.pipeline;
    }

    private _ensureMipPipeline(format: GPUTextureFormat): GPURenderPipeline {
        const cached = this._mipPipelines.get(format);
        if (cached) return cached.pipeline;
        const device = getGPUDevice();
        const layout = device.createPipelineLayout({
            bindGroupLayouts: [this._mipLayoutRes!.layout],
        });
        const code = ShaderManager.get(['reflection/mip'], []);
        const module = device.createShaderModule({ code, label: 'reflection-mip' });
        const pipelineRes = new GPURenderPipelineResource({
            label: `reflection-mip-${format}`,
            layout,
            vertex: { module, entryPoint: ENTRY_POINT.VERTEX },
            fragment: { module, entryPoint: ENTRY_POINT.FRAGMENT, targets: [{ format }] },
            primitive: { topology: TOPOLOGY.TRIANGLE_LIST, cullMode: CULL_MODE.NONE },
            multisample: { count: 1 },
        });
        this._mipPipelines.set(format, pipelineRes);
        return pipelineRes.pipeline;
    }

    private _readCameraPosition(viewport: Viewport): void {
        const entity = viewport.camera;
        if (!entity) {
            this._cameraPosition.x = 0;
            this._cameraPosition.y = 0;
            this._cameraPosition.z = 0;
            return;
        }
        const e = entity.transformComponent.worldMatrix.elements;
        this._cameraPosition.x = e[12];
        this._cameraPosition.y = e[13];
        this._cameraPosition.z = e[14];
    }

    private _cleanupStaleResources(activeProbeIds: Set<string>): void {
        for (const [id, resources] of Array.from(this._probeResources.entries())) {
            if (activeProbeIds.has(id)) continue;
            disposeProbeResources(resources);
            this._probeResources.delete(id);
        }
    }
}

function getReflectionCaptureFrameState(renderer: object, frameId: number): ReflectionFrameState {
    let state = reflectionFrameStates.get(renderer);
    if (!state || state.frameId !== frameId) {
        state = {
            frameId,
            capturedProbeIds: new Set<string>(),
            droppedProbeIds: new Set<string>(),
            capturedCount: 0,
        };
        reflectionFrameStates.set(renderer, state);
    }
    return state;
}

function resolveBackgroundCube(viewport: Viewport): AbstractTexture | null {
    const background = viewport.scene.config.background ?? null;
    if (!background) return null;
    if (background.type === 'cube') return background.texture;
    return viewport.scene.config.environment?.specularCube ?? null;
}

function isEntityActive(entity: Entity): boolean {
    let current: Entity | null = entity;
    while (current) {
        if (!current.enabled) return false;
        current = current.parent;
    }
    return true;
}

function disposeProbeResources(resources: ProbeCaptureResources): void {
    for (const slot of resources.slots) {
        slot.destroy();
    }
    if (resources.skyUniformBuffers) {
        for (const buffer of resources.skyUniformBuffers) {
            ResourceManager.instance.release(buffer);
        }
        resources.skyUniformBuffers = null;
    }
    resources.skyUniformData = null;
    resources.skyBindGroups = null;
    resources.skyCube = null;
}
