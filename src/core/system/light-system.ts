import { AbstractSystem } from '../system/abstract-system';
import { Entity } from '../entity';
import { AbstractLightComponent } from '../../light/abstract-light-component';
import {
    SYSTEM_TYPE,
    SYSTEM_PRIORITY,
    COMPONENT_TYPE,
    MAX_LIGHTS,
    MAX_SHADOW_TEXTURE_LAYERS,
    LIGHT_BINDING_INDEX,
    BUFFER_TYPE,
    SAMPLER_TYPE,
    VIEW_DIMENSION,
    SAMPLE_TYPE,
    DEPTH_COMPARE_MODE,
    FILTER_MODE,
    ADDRESS_MODE,
    FORMAT,
    TEXTURE_FORMAT,
    ENVIRONMENT_UNIFORM_BYTES,
} from '../../constant';
import { ResourceManager } from '../resource/resource-manager';
import { GPUBufferResource } from '../resource/gpu-buffer-resource';
import { GPUBindGroupLayoutResource } from '../resource/gpu-bind-group-layout-resource';
import type { AbstractTexture } from '../../texture/abstract-texture';
import { getGPUDevice } from '../gpu-device-provider';
import { Matrix44 } from '../../math/matrix44';
import { Nullable } from '../../util/nullable';
import {
    DEFAULT_COLOR_MANAGEMENT,
    ResolvedColorManagementConfig,
} from '../../color';
import type { AbstractCameraComponent } from '../../camera/abstract-camera-component';
import { Vector3 } from '../../math/vector3';
import { Stats } from '../../util/stats';
import { RENDER_STATS_TYPE } from '../render/render-stats';
import { selectLights } from './light-selection';

/**
 *
 * 用结构化接口而不是直接依赖 `Environment` 类，避免 core → environment 的强耦合；
 * `Environment` 天然满足该结构。
 */
export interface EnvironmentBinding {
    /** 预过滤镜面 cube（mip 链 = roughness） */
    specularCube: AbstractTexture;
    /** SH9 系数（27 floats，rgb 交错） */
    sh9: Float32Array;
    /** 预过滤 mip 数 */
    mipCount: number;
}

/**
 * 阴影投射实体绑定条目（方向光级联 / 点光 cube 面 / 聚光灯单层透视）。
 * @group 系统
 */
export interface DirShadowEntity {
    viewProj: Matrix44;
    shadowBias: number;
    shadowMapSize: number;
    lightRef: Nullable<AbstractLightComponent>;
    cascadeCount: number;
    cascadeSplits: number[];
    /** 平行光正交投影的每纹素世界尺寸（点光 / 聚光为 0，shader 按深度计算）。 */
    texelWorldSize: number;
}

/**
 * 灯光系统：收集、排序、打包灯光与环境（IBL）数据并上传 UBO，并做灯光预算选择。
 * @group 系统
 */
export class LightSystem extends AbstractSystem {
    public readonly type = SYSTEM_TYPE.LIGHT;
    public readonly priority = SYSTEM_PRIORITY.LIGHT;

    public currentLights: AbstractLightComponent[] = [];

    private _shadowMapSize: number = 1024;
    private _dirShadowEntries: Array<DirShadowEntity> = [];
    /**
     * 真实阴影图（按需分配）。未分配时为 null，
     * 此时 bindGroup 绑定 1×1 占位纹理，保证"无阴影灯"场景的 draw 依然合法。
     */
    private _shadowDepthArrayTex: Nullable<GPUTexture> = null;
    private _shadowDepthArrayView: Nullable<GPUTextureView> = null;
    /** 占位阴影纹理（1×1×1 深度），常驻，避免 bindGroup 出现 undefined */
    private _shadowPlaceholderTex: Nullable<GPUTexture> = null;
    private _shadowPlaceholderView: Nullable<GPUTextureView> = null;
    /** 已分配阴影图的分辨率与层数（0 表示未分配真实阴影图） */
    private _shadowAllocatedSize = 0;
    private _shadowAllocatedLayers = 0;
    /** 按层视图缓存，避免每帧 createView */
    private _shadowLayerViews: GPUTextureView[] = [];

    /** 环境参数 UBO：9 × vec4（SH9）+ params */
    private _envBufferResource: Nullable<GPUBufferResource> = null;
    private readonly _envUniformData = new Float32Array(ENVIRONMENT_UNIFORM_BYTES / 4);
    private _envSampler: Nullable<GPUSampler> = null;
    /** 无环境时的占位视图（1×1，rgba8unorm） */
    private _envPlaceholderSpecularView: Nullable<GPUTextureView> = null;
    private _envPlaceholderLutView: Nullable<GPUTextureView> = null;
    private readonly _envPlaceholderTextures: GPUTexture[] = [];
    private _environment: Nullable<EnvironmentBinding> = null;
    private _environmentLut: Nullable<AbstractTexture> = null;
    private _environmentRotation = 0;
    private _bindGroup!: GPUBindGroup;
    private _bindGroupLayoutRes!: GPUBindGroupLayoutResource;
    private _shadowSampler!: GPUSampler;

    /**
     * 每盏灯占的 float 数（24 × 4 = 96 B）。
     * 布局见 `shader/common/binding/light-in.wgsl` 顶部的偏移表，两侧必须同步修改。
     */
    private readonly _LIGHT_STRIDE = 24;
    private readonly _SHADOW_STRIDE = 20;

    private _lightData!: Float32Array;
    private _lightBufferResource!: GPUBufferResource;
    private _shadowData!: Float32Array;
    private _shadowBufferResource!: GPUBufferResource;

    // ---------- 灯预算选择 ----------
    /** 本帧写入 UBO 的灯：环境/平行光（保持顺序）+ 点/聚光（按重要性降序） */
    private readonly _selectedLights: AbstractLightComponent[] = [];
    /** 上一帧入选的灯 id（迟滞用；用 id 而非引用，避免组件重建后失效） */
    private readonly _previousSelectedIds = new Set<string>();
    /** 选择是否需要在 `updateData()` 前重算 */
    private _selectionDirty = true;
    /** 相机世界位置 scratch */
    private readonly _cameraPosition = new Vector3();
    /** 迟滞系数（0 ~ 1）：上一帧入选的灯打分乘以 `1 + selectionHysteresis` */
    public selectionHysteresis = 0.1;
    /** 本帧灯数 UBO（16 B：`count` + 3 个保留） */
    private readonly _lightParamsData = new Float32Array(4);
    private _lightParamsBufferResource!: GPUBufferResource;

    constructor() {
        super();
        this.initialize();
    }

    public get shadowMapSize(): number {
        return this._shadowMapSize;
    }

    public set shadowMapSize(size: number) {
        this._shadowMapSize = size;
        this.rebuildShadowArrayTexture();
    }

    public addShadowEntity(viewProj: Matrix44, shadowBias: number, lightRef: Nullable<AbstractLightComponent>, cascadeCount: number = 1, cascadeSplits: number[] = [], texelWorldSize: number = 0): void {
        this._dirShadowEntries.push({
            viewProj: viewProj,
            shadowBias: shadowBias,
            lightRef: lightRef,
            shadowMapSize: this.shadowMapSize,
            cascadeCount,
            cascadeSplits: cascadeSplits.slice(),
            texelWorldSize: Number.isFinite(texelWorldSize) && texelWorldSize > 0 ? texelWorldSize : 0,
        });
    }

    protected initialize(): void {
        this._lightData = new Float32Array(MAX_LIGHTS * this._LIGHT_STRIDE);
        this._shadowData = new Float32Array(MAX_SHADOW_TEXTURE_LAYERS * this._SHADOW_STRIDE);
        this.initResource();
        this.initShadowSampler();
        this.initShadowPlaceholder();
        this.initEnvironmentResources();
        this.rebuildBindGroup();
    }

    /** 环境资源：UBO + 采样器 + 1×1 占位（无环境时 bindGroup 仍需合法） */
    private initEnvironmentResources(): void {
        if (this._envBufferResource) return;

        this._envBufferResource = new GPUBufferResource({
            size: ENVIRONMENT_UNIFORM_BYTES,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });

        this._envSampler = getGPUDevice().createSampler({
            magFilter: FILTER_MODE.LINEAR,
            minFilter: FILTER_MODE.LINEAR,
            mipmapFilter: FILTER_MODE.LINEAR,
            addressModeU: ADDRESS_MODE.CLAMP_TO_EDGE,
            addressModeV: ADDRESS_MODE.CLAMP_TO_EDGE,
            addressModeW: ADDRESS_MODE.CLAMP_TO_EDGE,
        });

        const device = getGPUDevice();

        const lutTex = device.createTexture({
            size: [1, 1],
            format: TEXTURE_FORMAT.RGBA_8_UNORM,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
        });
        this._envPlaceholderTextures.push(lutTex);
        this._envPlaceholderLutView = lutTex.createView({ dimension: VIEW_DIMENSION.TWO_D });

        const cubeTex = device.createTexture({
            size: [1, 1, 6],
            format: TEXTURE_FORMAT.RGBA_8_UNORM,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
        });
        this._envPlaceholderTextures.push(cubeTex);
        this._envPlaceholderSpecularView = cubeTex.createView({
            dimension: VIEW_DIMENSION.CUBE,
            arrayLayerCount: 6,
        });
    }

    protected initResource(): void {
        const lightBufferByteSize = this._lightData.length * 4;
        const shadowBufferByteSize = this._shadowData.length * 4;

        this._bindGroupLayoutRes = new GPUBindGroupLayoutResource({
            entries: [
                { binding: LIGHT_BINDING_INDEX.LIGHTS_IN, visibility: GPUShaderStage.FRAGMENT, buffer: { type: BUFFER_TYPE.UNIFORM } },
                { binding: LIGHT_BINDING_INDEX.LIGHTS_SHADOW, visibility: GPUShaderStage.FRAGMENT, buffer: { type: BUFFER_TYPE.UNIFORM } },
                { binding: LIGHT_BINDING_INDEX.SHADOW_SAMPLER, visibility: GPUShaderStage.FRAGMENT, sampler: { type: SAMPLER_TYPE.COMPARISON } },
                {
                    binding: LIGHT_BINDING_INDEX.SHADOW_TEXTURE, visibility: GPUShaderStage.FRAGMENT, texture: {
                        viewDimension: VIEW_DIMENSION.TWO_D_ARRAY, sampleType: SAMPLE_TYPE.DEPTH
                    }
                },
                { binding: LIGHT_BINDING_INDEX.ENVIRONMENT, visibility: GPUShaderStage.FRAGMENT, buffer: { type: BUFFER_TYPE.UNIFORM } },
                {
                    binding: LIGHT_BINDING_INDEX.ENV_SPECULAR, visibility: GPUShaderStage.FRAGMENT,
                    texture: { viewDimension: VIEW_DIMENSION.CUBE, sampleType: SAMPLE_TYPE.FLOAT }
                },
                {
                    binding: LIGHT_BINDING_INDEX.ENV_BRDF_LUT, visibility: GPUShaderStage.FRAGMENT,
                    texture: { viewDimension: VIEW_DIMENSION.TWO_D, sampleType: SAMPLE_TYPE.FLOAT }
                },
                { binding: LIGHT_BINDING_INDEX.ENV_SAMPLER, visibility: GPUShaderStage.FRAGMENT, sampler: { type: 'filtering' } },
                // 本帧灯数：片元循环据此提前 break，灯少时不付满额代价
                { binding: LIGHT_BINDING_INDEX.LIGHT_PARAMS, visibility: GPUShaderStage.FRAGMENT, buffer: { type: BUFFER_TYPE.UNIFORM } },
            ]
        });

        this._lightBufferResource = new GPUBufferResource({
            size: lightBufferByteSize,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });

        this._shadowBufferResource = new GPUBufferResource({
            size: shadowBufferByteSize,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });

        // 以 CPU 数组作为重建数据源：设备丢失恢复时回放当前灯数
        this._lightParamsBufferResource = new GPUBufferResource({
            size: this._lightParamsData.length * 4,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }, this._lightParamsData);
    }

    private initShadowSampler(): void {
        this._shadowSampler = getGPUDevice().createSampler({
            compare: DEPTH_COMPARE_MODE.LESS,
            magFilter: FILTER_MODE.LINEAR,
            minFilter: FILTER_MODE.LINEAR,
            addressModeU: ADDRESS_MODE.CLAMP_TO_EDGE,
            addressModeV: ADDRESS_MODE.CLAMP_TO_EDGE,
            addressModeW: ADDRESS_MODE.CLAMP_TO_EDGE
        });
    }

    /** 创建 1×1 占位阴影纹理：保证没有投影灯时 bindGroup 依然有效 */
    private initShadowPlaceholder(): void {
        if (this._shadowPlaceholderTex) return;
        const desc: GPUTextureDescriptor = {
            size: [1, 1, 1],
            format: FORMAT.DEPTH_32_FLOAT,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.RENDER_ATTACHMENT,
        };
        this._shadowPlaceholderTex = getGPUDevice().createTexture(desc);
        this._shadowPlaceholderView = this._shadowPlaceholderTex.createView({
            dimension: VIEW_DIMENSION.TWO_D_ARRAY,
            baseArrayLayer: 0,
            arrayLayerCount: 1,
        });
    }

    /**
     * 按"本次渲染需要多少层"预分配阴影图。
     * 由 ShadowPass 在收集任务前调用，避免逐个图层触发多次重建。
     */
    public ensureShadowLayers(requiredLayers: number): void {
        this._ensureShadowCapacity(requiredLayers);
    }

    /**
     * 标记阴影图需要按新尺寸/层数重建（惰性）。
     * 无投影灯的场景不会分配真实阴影图：默认配置下曾是 1024²×24 ≈ 96 MiB/视口。
     */
    public rebuildShadowArrayTexture(): void {
        this._shadowAllocatedSize = -1;
    }

    private _growLayers(required: number, current: number): number {
        let layers = Math.max(1, current);
        while (layers < required) {
            layers = Math.min(MAX_SHADOW_TEXTURE_LAYERS, layers * 2);
        }
        return Math.min(MAX_SHADOW_TEXTURE_LAYERS, Math.max(layers, required));
    }

    private _ensureShadowCapacity(requiredLayers: number): void {
        const size = this._shadowMapSize;
        const needed = Math.max(1, Math.min(MAX_SHADOW_TEXTURE_LAYERS, requiredLayers));

        if (
            this._shadowDepthArrayTex &&
            this._shadowAllocatedSize === size &&
            this._shadowAllocatedLayers >= needed
        ) {
            return;
        }

        const sameSize = this._shadowAllocatedSize === size;
        const layers = this._growLayers(needed, sameSize ? this._shadowAllocatedLayers : 0);

        const texDesc: GPUTextureDescriptor = {
            size: [size, size, layers],
            format: FORMAT.DEPTH_32_FLOAT,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING,
        };
        const newTex = getGPUDevice().createTexture(texDesc);
        const newView = newTex.createView({
            dimension: VIEW_DIMENSION.TWO_D_ARRAY,
            baseArrayLayer: 0,
            arrayLayerCount: layers,
        });

        const oldTex = this._shadowDepthArrayTex;
        this._shadowDepthArrayTex = newTex;
        this._shadowDepthArrayView = newView;
        this._shadowAllocatedSize = size;
        this._shadowAllocatedLayers = layers;
        this._shadowLayerViews = [];

        this.rebuildBindGroup();

        // 旧纹理可能仍在上一帧的 GPU 队列中：destroy 只阻止后续使用，在飞命令会自然完成
        if (oldTex && oldTex !== newTex) {
            try { oldTex.destroy(); } catch { /* ignore */ }
        }
    }

    public getShadowArrayLayerView(layerIndex: number): GPUTextureView {
        this._ensureShadowCapacity(layerIndex + 1);
        if (!this._shadowDepthArrayTex) throw new Error("shadow array tex 未初始化");
        const cached = this._shadowLayerViews[layerIndex];
        if (cached) return cached;
        const view = this._shadowDepthArrayTex.createView({
            dimension: VIEW_DIMENSION.TWO_D_ARRAY,
            baseArrayLayer: layerIndex,
            arrayLayerCount: 1
        });
        this._shadowLayerViews[layerIndex] = view;
        return view;
    }

    private rebuildBindGroup(): void {
        const shadowView = this._shadowDepthArrayView ?? this._shadowPlaceholderView;
        if (!shadowView) return;
        if (!this._envBufferResource || !this._envSampler) return;

        const entries: GPUBindGroupEntry[] = [
            { binding: LIGHT_BINDING_INDEX.LIGHTS_IN, resource: { buffer: this._lightBufferResource.buffer! } },
            { binding: LIGHT_BINDING_INDEX.LIGHTS_SHADOW, resource: { buffer: this._shadowBufferResource.buffer! } },
            { binding: LIGHT_BINDING_INDEX.SHADOW_SAMPLER, resource: this._shadowSampler },
            { binding: LIGHT_BINDING_INDEX.SHADOW_TEXTURE, resource: shadowView },
            { binding: LIGHT_BINDING_INDEX.ENVIRONMENT, resource: { buffer: this._envBufferResource.buffer! } },
            {
                binding: LIGHT_BINDING_INDEX.ENV_SPECULAR,
                resource: this._environment?.specularCube.getView() ?? this._envPlaceholderSpecularView!,
            },
            {
                binding: LIGHT_BINDING_INDEX.ENV_BRDF_LUT,
                resource: this._environmentLut?.getView() ?? this._envPlaceholderLutView!,
            },
            { binding: LIGHT_BINDING_INDEX.ENV_SAMPLER, resource: this._envSampler },
            { binding: LIGHT_BINDING_INDEX.LIGHT_PARAMS, resource: { buffer: this._lightParamsBufferResource.buffer! } },
        ];

        this._bindGroup = getGPUDevice().createBindGroup({
            layout: this._bindGroupLayoutRes.layout,
            entries
        });
    }

    /**
     *
     * - `environment` 为 null 时回落到 1×1 占位 + `flags = 0`（材质侧 `USE_IBL` 会得到 0 贡献）；
     * - `lut` 通常是 `EnvironmentRegistry.instance.getBrdfLut()`（全局单例）。
     *
     * 每帧调用是安全的：引用未变时直接返回，不重建 bind group。
     */
    public setEnvironment(
        environment: Nullable<EnvironmentBinding>,
        lut: Nullable<AbstractTexture> = null,
        rotation = 0
    ): void {
        if (
            this._environment === environment &&
            this._environmentLut === lut &&
            this._environmentRotation === rotation
        ) return;
        this._environment = environment;
        this._environmentLut = lut;
        this._environmentRotation = rotation;
        this.uploadEnvironmentUniform();
        this.rebuildBindGroup();
    }

    /** 当前环境旋转（弧度，绕 +Y）。 */
    public get environmentRotation(): number {
        return this._environmentRotation;
    }

    /** 当前环境（只读，诊断用）。 */
    public get environment(): Nullable<EnvironmentBinding> {
        return this._environment;
    }

    private uploadEnvironmentUniform(): void {
        const buffer = this._envBufferResource?.buffer;
        if (!buffer) return;

        const data = this._envUniformData;
        data.fill(0);

        const env = this._environment;
        if (env) {
            for (let c = 0; c < 9; c++) {
                data[c * 4] = env.sh9[c * 3];
                data[c * 4 + 1] = env.sh9[c * 3 + 1];
                data[c * 4 + 2] = env.sh9[c * 3 + 2];
            }
            // params = (intensity, specularMipCount, flags, rotation)
            data[36] = 1;
            data[37] = Math.max(1, env.mipCount);
            data[38] = 3;   // bit0 = specular cube, bit1 = SH9
            data[39] = this._environmentRotation;
        }

        getGPUDevice().queue.writeBuffer(buffer, 0, data);
    }

    public updateData(colorManagement: ResolvedColorManagementConfig = DEFAULT_COLOR_MANAGEMENT): void {
        // 选灯：正常已由 `updateSelection()` 在本帧算好；
        // 未调用（手动驱动系统）时退化为"按收集顺序取前 N"，不会出现"没灯"。
        if (this._selectionDirty) this._computeSelection(null);

        const lightData = this._lightData;
        const shadowData = this._shadowData;
        lightData.fill(0);
        shadowData.fill(0);
        const selected = this._selectedLights;
        const lightCount = Math.min(selected.length, MAX_LIGHTS);
        const linearizeColor = true;

        for (let i = 0; i < lightCount; i++) {
            const ofs = i * this._LIGHT_STRIDE;
            const light = selected[i];
            light.getLightData(lightData, ofs, linearizeColor);
            let shadowIdx = -1;
            let cascadeCount = 1;
            const cascadeSplits = [0, 0, 0, 0];
            if (light.castShadow) {
                const entryIndex = this._dirShadowEntries.findIndex(e => e.lightRef === light);
                if (entryIndex >= 0) {
                    shadowIdx = entryIndex;
                    const entry = this._dirShadowEntries[entryIndex];
                    cascadeCount = entry.cascadeCount;
                    for (let s = 0; s < Math.min(4, entry.cascadeSplits.length); s++) {
                        cascadeSplits[s] = entry.cascadeSplits[s];
                    }
                }
            }
            // 偏移 16..21：布局见 `shader/common/binding/light-in.wgsl` 顶部偏移表
            lightData[ofs + 16] = shadowIdx;
            lightData[ofs + 17] = cascadeCount;
            lightData[ofs + 18] = cascadeSplits[0];
            lightData[ofs + 19] = cascadeSplits[1];
            lightData[ofs + 20] = cascadeSplits[2];
            lightData[ofs + 21] = cascadeSplits[3];
            // 偏移 23：阴影法线偏移（单位：阴影贴图纹素）
            lightData[ofs + 23] = light.shadowNormalBias;
        }

        for (let si = 0; si < MAX_SHADOW_TEXTURE_LAYERS; si++) {
            const entry = this._dirShadowEntries[si];
            const off = si * this._SHADOW_STRIDE;
            if (entry) {
                shadowData.set(entry.viewProj.elements, off);
                shadowData[off + 16] = entry.shadowBias;
                shadowData[off + 17] = entry.shadowMapSize;
                shadowData[off + 18] = entry.texelWorldSize;
            } else {
                shadowData.fill(0, off, off + this._SHADOW_STRIDE);
            }
        }

        this._lightParamsData[0] = lightCount;
        this._lightParamsBufferResource.write(this._lightParamsData, 0);

        this._lightBufferResource.write(lightData, 0);
        this._shadowBufferResource.write(shadowData, 0);
    }

    /** 本帧实际参与着色的灯（预算内）。`ShadowPass` 从这里选投影灯，保证是它的子集。 */
    public get selectedLights(): ReadonlyArray<AbstractLightComponent> {
        return this._selectedLights;
    }

    /**
     * 计算本帧灯选择。
     *
     * 必须在 `ShadowPass.prepare()` **之前**调用：阴影灯从 `selectedLights` 里挑，
     * 这样才不会出现"没有光照却有阴影"。`Engine` 在 `Viewport.update()` 之后调用它。
     */
    public updateSelection(camera: AbstractCameraComponent | null): void {
        this._computeSelection(camera);
        this._selectionDirty = false;
    }

    private _computeSelection(camera: AbstractCameraComponent | null): void {
        let cameraPosition: Vector3 | null = null;
        if (camera) {
            // 相机世界位置 = inverseView 的平移列（与 `updateViewMatrix` 的约定一致）
            const m = camera.inverseViewMatrix.elements;
            this._cameraPosition.x = m[12];
            this._cameraPosition.y = m[13];
            this._cameraPosition.z = m[14];
            cameraPosition = this._cameraPosition;
        }

        const dropped = selectLights({
            lights: this.currentLights,
            cameraPosition,
            frustum: camera ? camera.frustum : null,
            budget: MAX_LIGHTS,
            previous: this._previousSelectedIds,
            hysteresis: this.selectionHysteresis,
        }, this._selectedLights);

        Stats.frameAccumulate(RENDER_STATS_TYPE.LIGHT_SELECTED_COUNT, this._selectedLights.length);
        Stats.frameAccumulate(RENDER_STATS_TYPE.LIGHT_DROPPED_COUNT, dropped);

        // 更新迟滞集合（用 id：灯组件可能被销毁重建）
        this._previousSelectedIds.clear();
        for (let i = 0; i < this._selectedLights.length; i++) {
            this._previousSelectedIds.add(this._selectedLights[i].id);
        }
    }

    public update(_delta: number, entities: Entity[]): void {
        this.currentLights.length = 0;
        // 实体级 update 由 TransformSystem 统一驱动，这里只收集灯光
        const traverse = (entity: Entity) => {
            if (!entity.enabled) return;
            const light = entity.getComponent<AbstractLightComponent>(COMPONENT_TYPE.LIGHT);
            if (light && light.enabled) this.currentLights.push(light);
            entity.children.forEach(traverse);
        };
        entities.forEach(traverse);
        // 灯集合已变化 → 本帧的选择结果失效，`updateSelection()`（或 `updateData()` 的兜底）会重算
        this._selectionDirty = true;
        // 这里**不上传 UBO**：`Engine` 在 `Viewport.update()` 之后统一调用一次
        // `updateData(effectiveColorManagement)`（`engine.ts`）。
        // 此前两处都调用，导致每帧每视口重复 `fill(0)` + 640B 上传
        // 脱离 Engine 手动驱动时，
        // 收集完自行调用 `updateData()` 即可。
    }

    public get bindGroup(): GPUBindGroup {
        return this._bindGroup;
    }

    public get bindGroupLayout(): GPUBindGroupLayout {
        return this._bindGroupLayoutRes.layout;
    }

    public clearShadowEntries(): void {
        this._dirShadowEntries.length = 0;
    }

    public destroy(): void {
        if (this._lightBufferResource) ResourceManager.instance.release(this._lightBufferResource);
        if (this._shadowBufferResource) ResourceManager.instance.release(this._shadowBufferResource);
        if (this._lightParamsBufferResource) ResourceManager.instance.release(this._lightParamsBufferResource);
        if (this._bindGroupLayoutRes) ResourceManager.instance.release(this._bindGroupLayoutRes);
        if (this._shadowDepthArrayTex) {
            try { this._shadowDepthArrayTex.destroy(); } catch { /* ignore */ }
            this._shadowDepthArrayTex = null;
        }
        if (this._shadowPlaceholderTex) {
            try { this._shadowPlaceholderTex.destroy(); } catch { /* ignore */ }
            this._shadowPlaceholderTex = null;
        }
        this._shadowDepthArrayView = null;
        this._shadowPlaceholderView = null;
        this._shadowLayerViews = [];
        this._shadowAllocatedSize = 0;
        this._shadowAllocatedLayers = 0;
        this._bindGroup = null!;
        this.currentLights.length = 0;
        this._selectedLights.length = 0;
        this._previousSelectedIds.clear();
        this._selectionDirty = true;
        this.clearShadowEntries();
    }
}