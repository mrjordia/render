import { Nullable } from '../util/nullable';
import { UUIDGenerator } from '../util/uuid';
import { Color3 } from '../math/color3';
import { BLEND_MODE, BUFFER_TYPE, DEPTH_COMPARE_MODE, MATERIAL_BIND_RESOURCE_KIND, MESH_MATERIAL_SIDE, STENCIL_PASS_MODE, TOPOLOGY, UNIFORM_BUFFER_SIZE, VIEW_DIMENSION } from '../constant';
import * as Algebra from '../math/algebra';
import { getGPUDevice } from '../core/gpu-device-provider';
import { GPUBufferResource } from '../core/resource/gpu-buffer-resource';
import { ResourceManager } from '../core/resource/resource-manager';
import { ShaderPublic } from '../shader/shader-public';
import { AbstractGeometry } from '../geometry/abstract-geometry';
import { RenderableGeometry } from '../geometry/renderable-geometry';
import { GPUBindGroupLayoutResource } from '../core/resource/gpu-bind-group-layout-resource';
import { COLOR_SPACE } from '../color/color-space';
import { COLOR_PIPELINE_MODE } from '../color/color-management';
import { SharedMaterialLayoutCache } from './material-layout';
import type { MaterialBindGroupLayout } from './material-layout';
import type { MaterialShaderContext } from './material-shader-context';
import type { MaterialShadowShaderSource } from './material-shadow';

/**
 * 材质基础配置（颜色 / 不透明度 / 混合 / 深度 / 模板等公共项）。
 * @group 材质
 */
export interface AbstractMaterialConfig {
    name: string;
    albedoColor: Color3;
    /** albedoColor 的颜色空间；默认 SRGB（glTF baseColorFactor 请显式传 LINEAR_SRGB）。 */
    albedoColorSpace?: COLOR_SPACE;
    opacity: number;
    transparent: boolean;
    /** 深度写覆盖；null/省略表示沿用视口配置 */
    depthWriteEnabled?: Nullable<boolean>;
    /** 混合模式（默认 ALPHA），仅在 transparent = true 时生效 */
    blendMode?: BLEND_MODE;
    /** 是否写入颜色（默认 true）；false 用于模板遮罩/封口 mask 趟 */
    colorWrite?: boolean;
    /** 深度比较覆盖；null/省略表示沿用视口配置 */
    depthCompare?: Nullable<DEPTH_COMPARE_MODE>;
    /** 语义化模板模式（默认 NONE） */
    stencilMode?: STENCIL_PASS_MODE;
    /** 动态模板参考值（0-255，默认 1），不改变管线 */
    stencilReference?: number;
}

/**
 * 材质抽象基类。
 *
 * @remarks
 * 负责材质 UBO / BindGroup 的创建与缓存、混合 / 深度 / 模板等管线状态，
 * 以及设备丢失后的统一重建（内部注册表）。混合 / 深度写 / 颜色写 / 模板模式变化会触发管线重建。
 *
 * **材质作者契约（冻结）**
 *
 * 适用于 `MaterialExtension`、`ShaderMaterial` 与低层 `AbstractMaterial` 子类：
 * - **绑定布局**：材质资源只能放入 group 3，槽位分配遵循 `MATERIAL_BIND_GROUP_INDEX` 的说明。
 *   扩展 / 自定义材质参数使用 binding 8 的独立 UBO，贴图槽 9..12、采样器槽 13..16；
 *   17..24 为引擎内置贴图 / 采样器槽（17..22 采样器、23 emissive 贴图、24 emissive 采样器），
 *   材质作者不得占用；不得新增 bind group。
 * - **管线失效**：会改变 WGSL 源码、define、顶点布局需求、绑定布局或管线状态的变化都必须反映到
 *   `featureKey`（或通过修订号进入管线缓存键），并保证 `needsUpdate()` 能触发管线重建；
 *   opacity / 颜色等只写 uniform 的数值不得进入 `featureKey`。
 * - **绑定失效**：仅绑定资源变化（贴图 / UBO 替换）调用 `invalidateBindGroup()`；会改变 shader define 的
 *   贴图 / 颜色空间 / 开关变化同时调用 `invalidateFeatureKey()`；动态增删绑定点调用 `invalidateBindGroupLayout()`。
 * - **资源与设备恢复**：UBO 使用 `GPUBufferResource` 保存完整 CPU 数据源，`recreate()` 后必须能回放当前参数；
 *   共享贴图由资产 / 调用方管理，材质销毁不得释放非独占资源。
 * - **克隆语义**：`clone()` 必须复制材质状态并为变体创建独立 UBO / BindGroup；贴图按引用共享；
 *   `createPassVariant()` 生成的变体用于 `passMaterials` 与 `ClipCapComponent` 等绘制趟。
 * - **低层逃生舱**：子类必须实现 `getShaderCode`、`setBindGroupEntries`、`initUniformBuffer`、
 *   `updateMaterialParamsInternal`，并在影响管线的属性变化时正确失效 `featureKey` / BindGroup；
 *   优先复用 schema 与布局辅助工具，不要硬编码私有偏移或依赖自动编号的 binding 顺序；
 *   覆盖 `getShaderCode` 时应同步覆盖 `getShaderDefines` 以提供准确管线诊断。
 * - **共享管线**：基于 schema 的新材质可覆盖 `sharedPipelineKey` 与 `getSharedBindGroupLayout`，
 *   让相同程序的多个材质实例共享 `GPUBindGroupLayout` 与管线缓存。
 * - **阴影投射覆盖**：可覆盖 {@link AbstractMaterial.getShadowShaderSource} 返回自定义阴影着色器；
 *   阴影 Pass 仅复用 group 0（阴影矩阵动态 UBO）与 group 1（骨骼）绑定及几何顶点布局，
 *   不绑定主渲染的材质 group 3。返回 `null`（默认）时使用引擎标准阴影管线。
 *   `MaterialExtension` 不提供阴影覆盖，需要匹配顶点位移 / alpha discard 时使用 `ShaderMaterial.shadow`。
 *
 * **低层逃生舱（AbstractMaterial 子类化）**
 *
 * 普通材质优先使用 `MaterialExtension`（扩展内置网格材质）或 `ShaderMaterial`（完整自定义 WGSL）。
 * 仅当需要非网格拓扑、特殊绑定或高度定制的管线路径时，才直接继承 `AbstractMaterial`：
 * - **绑定布局**：只能使用材质 group 3 与 `MATERIAL_BINDING_SLOT` 冻结槽位（0 基础 UBO、1 默认采样器、
 *   2..7 内置贴图、8 扩展 / 自定义 UBO、9..12 自定义贴图、13..16 自定义采样器）；不得新增 bind group
 *   或占用 17..24 内置槽位 / 25+ 保留槽位。布局辅助使用 `MaterialBindGroupLayoutBuilder` / `buildMaterialResourceBindGroupLayout`；
 * - **uniform 与回退**：优先复用 `MaterialUniformWriter` 打包字段；缺失贴图 / 采样器分别使用
 *   `resolveMaterialTextureView` / `resolveMaterialTextureSampler` / `resolveMaterialDefaultSampler` 回退，贴图归调用方所有；
 * - **必须实现的方法**：`getShaderCode`、`getShaderDefines`、`setBindGroupEntries`、`initUniformBuffer`、
 *   `updateMaterialParamsInternal`、`clone`；影响管线对象的属性变化才进入 `computeFeatureKey()`，
 *   仅 uniform 数值变化调用 `queueUpdateParams()` / `updateMaterialParamsInternal()`；
 * - **设备丢失恢复**：`initUniformBuffer()` 推荐调用 `initUniformBufferResource()` 创建 UBO，
 *   `updateMaterialParamsInternal()` 使用 `writeUniformBufferData()` 整块上传当前参数；`recreate()` 会自动
 *   重建 `_uniformBufferRes` 并失效 BindGroup。子类额外创建的 GPU 资源需在 `recreate()` 重建并在 `destroy()` 释放；
 * - **克隆**：`clone()` 复制材质状态并为变体创建独立 UBO / BindGroup，共享贴图引用；
 *   `destroy()` 先释放自有资源再调用 `super.destroy()`。
 *
 * 最小实现示例：
 * ```ts
 * const resources = compileMaterialResourceSchema({
 *     uniforms: { tint: { type: 'vec4', value: [1, 1, 1, 1] } },
 * });
 * const layout = buildMaterialResourceBindGroupLayout(resources);
 *
 * class SolidColorMaterial extends AbstractMaterial {
 *     public readonly topology = TOPOLOGY.TRIANGLE_LIST;
 *     private readonly _writer = new MaterialUniformWriter(resources.uniforms);
 *     private readonly _wgsl = generateMaterialResourceWgsl(resources);
 *     private readonly _layout = layout;
 *
 *     public constructor() { super({ name: 'SolidColorMaterial' }); }
 *
 *     public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
 *         void geometry;
 *         const defines: string[] = [];
 *         this.collectOutputDefines(defines, context);
 *         return defines;
 *     }
 *
 *     public getShaderCode(geometry: RenderableGeometry, context?: MaterialShaderContext): string {
 *         void geometry;
 *         const shader = `#include "common/method/tonemap"
 * #include "common/binding/camera"
 * #include "common/binding/transform"
 * ${this._wgsl}
 * @vertex fn vertexMain(@location(#{positionLocation}) pos: vec3f) -> @builtin(position) vec4f {
 *     return camera.viewProjection * transform.world * vec4f(pos, 1.0);
 * }
 * @fragment fn fragmentMain() -> @location(0) vec4f {
 *     return vec4f(finalizeColor(materialParams.tint.rgb), materialParams.tint.a);
 * }`;
 *         ShaderManager.initialize();
 *         return ShaderPreprocessor.process(shader, new Set(this.getShaderDefines(geometry, context)), this._shaderPublic);
 *     }
 *
 *     public setTint(value: ReadonlyArray<number>): void {
 *         this._writer.set('tint', value);
 *         this.writeUniformBufferData(this._writer.data);
 *     }
 *
 *     protected getSharedBindGroupLayout(): MaterialBindGroupLayout { return this._layout; }
 *     protected initUniformBuffer(): void { this.initUniformBufferResource(this._writer.layout.size); }
 *     protected updateMaterialParamsInternal(): void { this.writeUniformBufferData(this._writer.data); }
 *     protected setBindGroupEntries(): void {
 *         this.addBindGroupEntryAt(
 *             MATERIAL_BINDING_SLOT.EXTENSION_UBO,
 *             MATERIAL_BIND_RESOURCE_KIND.UBO,
 *             GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
 *             { buffer: this._uniformBufferRes!.buffer, offset: 0, size: this._writer.layout.size },
 *         );
 *     }
 *
 *     public clone(): SolidColorMaterial {
 *         const variant = new SolidColorMaterial();
 *         variant.setTint(this._writer.get('tint') as number[]);
 *         return variant;
 *     }
 * }
 * ```
 *
 * 网格材质扩展钩子、`ShaderMaterial` 配置与颜色输出契约见 `AbstractMeshMaterial`。
 * @group 材质
 */
export abstract class AbstractMaterial {
    /** 设备丢失恢复时用于统一重建材质 GPU 状态 */
    private static readonly _registry = new Set<AbstractMaterial>();

    public readonly name: string;
    public readonly id: string = UUIDGenerator.generate();
    public enabled: boolean = true;
    public blend: boolean = true;
    public renderOrder: number = 0;

    public _bindGroup: Nullable<GPUBindGroup> = null;

    protected _albedoColor: Color3;
    /** albedoColor 的输入颜色空间；默认 SRGB。 */
    protected _albedoColorSpace: COLOR_SPACE = COLOR_SPACE.SRGB;
    protected _opacity: number;
    protected _transparent: boolean;
    protected _uniformBufferRes: Nullable<GPUBufferResource> = null;
    protected _side: MESH_MATERIAL_SIDE = MESH_MATERIAL_SIDE.DOUBLE;
    /** 是否参与雾效（材质级开关，变化会触发管线重建） */
    protected _fogEnabled: boolean = true;
    /** 深度写覆盖；null = 沿用视口配置（变化会触发管线重建） */
    protected _depthWriteEnabled: Nullable<boolean> = null;
    /** 混合模式（变化会触发管线重建） */
    protected _blendMode: BLEND_MODE = BLEND_MODE.ALPHA;
    /** 是否写入颜色（变化会触发管线重建） */
    protected _colorWrite: boolean = true;
    /** 深度比较覆盖；null = 沿用视口配置（变化会触发管线重建） */
    protected _depthCompare: Nullable<DEPTH_COMPARE_MODE> = null;
    /** 语义化模板模式（变化会触发管线重建） */
    protected _stencilMode: STENCIL_PASS_MODE = STENCIL_PASS_MODE.NONE;
    /** 动态模板参考值（0-255），只写 RenderPass，不改变管线 */
    protected _stencilReference: number = 1;

    protected _shaderPublic: ShaderPublic;
    private _bindGroupLayoutRes: Nullable<GPUBindGroupLayoutResource> = null;
    /** 当前绑定布局是否来自共享布局缓存（释放时需走引用计数而不是直接销毁） */
    private _bindGroupLayoutShared = false;
    /** 当前共享布局签名（用于管线缓存标识与布局缓存释放） */
    private _sharedBindGroupLayoutSignature: string | null = null;
    private _version: number = 0;
    private _needsUpdate: boolean = false;
    /** 管线特征签名缓存 */
    private _featureKey: string | null = null;

    public static readonly BINDING_UBO = 0;
    public static readonly BINDING_UBO_KEY = 'bindingMaterialUbo';
    public static readonly BINDING_SAMPLER = 1;
    public static readonly BINDING_SAMPLER_KEY = 'bindingMaterialSampler';

    constructor(config?: Partial<AbstractMaterialConfig>) {
        this._shaderPublic = new ShaderPublic(
            [AbstractMaterial.BINDING_UBO_KEY, AbstractMaterial.BINDING_UBO],
            [AbstractMaterial.BINDING_SAMPLER_KEY, AbstractMaterial.BINDING_SAMPLER],
            [AbstractGeometry.POSITION_LOCATION_KEY, AbstractGeometry.POSITION_LOCATION],
        );
        this.name = config?.name || 'AbstractMaterial';
        this._albedoColor = config?.albedoColor ?? new Color3(1, 1, 1);
        this._albedoColorSpace = config?.albedoColorSpace ?? COLOR_SPACE.SRGB;
        this._opacity = Math.max(0, Math.min(1, config?.opacity ?? 1.0));
        this._transparent = config?.transparent ?? (this._opacity < 1.0);
        this.blend = this._transparent;
        this._depthWriteEnabled = config?.depthWriteEnabled ?? null;
        this._blendMode = config?.blendMode ?? BLEND_MODE.ALPHA;
        this._colorWrite = config?.colorWrite ?? true;
        this._depthCompare = config?.depthCompare ?? null;
        this._stencilMode = config?.stencilMode ?? STENCIL_PASS_MODE.NONE;
        this._stencilReference = AbstractMaterial.clampStencilReference(config?.stencilReference);
        AbstractMaterial._registry.add(this);
    }

    /** 模板参考值必须是 0-255 的整数（WebGPU `GPUStencilValue`） */
    private static clampStencilReference(value: Nullable<number> | undefined): number {
        if (typeof value !== 'number' || !Number.isFinite(value)) return 1;
        return Math.max(0, Math.min(255, Math.floor(value)));
    }

    public get version(): number {
        return this._version;
    }

    /**
     * 影响 RenderPipeline / shader 拓扑的特征签名，子类按需覆盖（如贴图有无对应的 define）。
     * 只应包含"会改变管线对象"的因素：opacity、颜色等只写 uniform 的值不要放进来，
     * 否则会导致每帧新建管线。
     */
    protected computeFeatureKey(): string {
        const depth = this._depthWriteEnabled === null
            ? 'viewport'
            : (this._depthWriteEnabled ? '1' : '0');
        const depthCompare = this._depthCompare === null ? 'viewport' : this._depthCompare;
        return `side:${this._side}` +
            `:fog:${this._fogEnabled ? 1 : 0}` +
            `:acs:${this._albedoColorSpace}` +
            `:depth:${depth}` +
            `:dcmp:${depthCompare}` +
            `:blend:${this._blendMode}` +
            `:cw:${this._colorWrite ? 1 : 0}` +
            `:sten:${this._stencilMode}`;
    }

    /** 惰性计算的管线特征签名 */
    public get featureKey(): string {
        if (this._featureKey === null) {
            this._featureKey = this.computeFeatureKey();
        }
        return this._featureKey;
    }

    /**
     * 使缓存的 BindGroup 失效（保留绑定布局）。
     *
     * @remarks
     * 仅用于绑定资源替换（贴图 / UBO 数据源等）而不改变 shader define / 管线状态的场景；
     * 布局与管线缓存继续复用。
     */
    public invalidateBindGroup(): void {
        this._bindGroup = null;
    }

    /**
     * 使管线特征签名失效。
     *
     * @remarks
     * 会改变 shader define / WGSL 变体 / 管线状态的材质属性变化（`side`、`fogEnabled`、
     * 深度 / 模板 / 顶点色 / 裁剪开关、贴图有无及颜色空间等）必须调用。
     * 下一次读取 `featureKey` 会重新计算，PipelineManager 将按新签名重建管线并回收旧管线。
     */
    public invalidateFeatureKey(): void {
        this._featureKey = null;
    }

    /**
     * 标记材质需要更新：递增 `version` 并失效 `featureKey` 与 BindGroup。
     *
     * @remarks
     * PipelineManager 的管线缓存键包含非共享材质的 `version` 与 `featureKey`；
     * 调用后下一次绘制会创建新管线并回收该材质旧管线缓存。
     * 共享管线材质（`sharedPipelineKey !== null`）不按实例 `version` 分桶，
     * 需将修订信息包含在 `sharedPipelineKey` 或 `featureKey` 中。
     */
    public needsUpdate(): void {
        this._needsUpdate = true;
        this._version++;
        this.invalidateFeatureKey();
        this.invalidateBindGroup();
    }

    /**
     * 可选共享管线键：返回非空字符串时，管线缓存按该键跨材质实例共享，
     * 而不是按 `material.id` + `version` 独立缓存。
     *
     * @remarks
     * 默认返回 `null`（每个材质实例独立管线，保持既有行为）。
     * 基于 schema 的新材质（如 `ShaderMaterial`）可覆盖本 getter 返回由
     * shader 内容 / defines / features / 布局签名组成的稳定程序签名；
     * 相同键要求 shader 源码、`featureKey`、绑定布局槽位与管线状态完全一致，
     * 且任何影响管线的修订都必须改变该键或 `featureKey`。
     */
    public get sharedPipelineKey(): string | null {
        return null;
    }

    /**
     * 当前共享绑定布局签名；未使用共享布局（或尚未创建绑定）时为 `null`。
     */
    public get sharedBindGroupLayoutSignature(): string | null {
        return this._sharedBindGroupLayoutSignature;
    }

    /**
     * 可选：返回跨材质实例共享的绑定布局描述（供基于 schema 的新材质覆盖）。
     *
     * @remarks
     * 返回 `null` 时使用当前实例独立 `bindGroupLayoutDescriptor`（既有材质行为）。
     * 返回布局后，绑定组布局由 {@link SharedMaterialLayoutCache} 按布局签名共享与引用计数管理；
     * 覆盖本方法的材质必须保证 `setBindGroupEntries` 按共享布局的 binding 槽位提供资源。
     */
    protected getSharedBindGroupLayout(): MaterialBindGroupLayout | null {
        return null;
    }

    public abstract get topology(): TOPOLOGY;

    public get bindGroup(): GPUBindGroup {
        if (this._bindGroup) return this._bindGroup;
        this.createBindGroup();
        return this._bindGroup!;
    }

    /**
     * 按当前 `bindGroupLayoutDescriptor` / 共享布局与 `setBindGroupEntries()` 创建并缓存 BindGroup。
     * 首次创建前会按需调用 `initUniformBuffer()`。
     */
    protected createBindGroup(): void {
        if (!this._uniformBufferRes) {
            this.initUniformBuffer();
        }

        this._bindGroupEntries.length = 0;
        this._bindGroupLayoutEntries.length = 0;
        this.setBindGroupEntries();
        // 绑定点集合通常由材质类固定，布局只创建一次；
        // 若重复创建会在管线缓存里不断产生新的 layout id，导致管线数量膨胀。
        if (!this._bindGroupLayoutRes) {
            const sharedLayout = this.getSharedBindGroupLayout();
            if (sharedLayout) {
                this._bindGroupLayoutRes = SharedMaterialLayoutCache.instance.acquire(sharedLayout);
                this._bindGroupLayoutShared = true;
                this._sharedBindGroupLayoutSignature = sharedLayout.signature;
            } else {
                this._bindGroupLayoutRes = new GPUBindGroupLayoutResource(this.bindGroupLayoutDescriptor);
                this._bindGroupLayoutShared = false;
                this._sharedBindGroupLayoutSignature = null;
            }
        }
        this._bindGroup = getGPUDevice().createBindGroup({
            layout: this._bindGroupLayoutRes.layout,
            entries: this._bindGroupEntries,
        });
    }

    /** 释放当前绑定布局（共享布局走引用计数，独占布局直接释放资源） */
    private _releaseBindGroupLayoutResource(): void {
        if (!this._bindGroupLayoutRes) return;
        if (this._bindGroupLayoutShared && this._sharedBindGroupLayoutSignature) {
            SharedMaterialLayoutCache.instance.release(this._sharedBindGroupLayoutSignature);
        } else {
            ResourceManager.instance.release(this._bindGroupLayoutRes);
        }
        this._bindGroupLayoutRes = null;
        this._bindGroupLayoutShared = false;
        this._sharedBindGroupLayoutSignature = null;
    }

    /**
     * 使 BindGroupLayout 也失效（子类若动态增删 / 变更绑定点集合时调用）。
     *
     * @remarks
     * 与 {@link invalidateBindGroup} 的区别：本方法释放布局资源并清空共享布局引用，
     * 下一次创建 BindGroup 时会按新的 `bindGroupLayoutDescriptor` / 共享布局重新构建；
     * 一般仅改变绑定资源、不改变绑定点集合的材质只需调用 `invalidateBindGroup()`。
     */
    public invalidateBindGroupLayout(): void {
        this._releaseBindGroupLayoutResource();
        this._bindGroup = null;
    }

    /** 当前待创建 BindGroup 的绑定条目；由 `setBindGroupEntries()` 填充并在创建前清空。 */
    protected _bindGroupEntries: { binding: number, resource: GPUBindingResource }[] = [];
    /** 当前 BindGroup 的布局条目；通常与 `_bindGroupEntries` 同步填充，槽位需保持固定。 */
    protected _bindGroupLayoutEntries: GPUBindGroupLayoutEntry[] = [];
    public get bindGroupLayoutDescriptor(): GPUBindGroupLayoutDescriptor {
        return { entries: this._bindGroupLayoutEntries, label: this.id };
    }

    /**
     * 按当前 `_bindGroupLayoutEntries.length` 自动追加绑定项（适用于内置材质的顺序槽位）。
     *
     * @remarks
     * 低层自定义材质应优先使用 {@link addBindGroupEntryAt} 显式指定冻结槽位，
     * 避免与扩展 / 自定义 UBO、贴图、采样器槽位冲突。
     */
    protected addBindGroupEntry(kind: MATERIAL_BIND_RESOURCE_KIND, visibility: number, resource: GPUBindingResource): void {
        this.addBindGroupEntryAt(this._bindGroupLayoutEntries.length, kind, visibility, resource);
    }

    /**
     * 按显式 binding 编号添加绑定项（供扩展 / 自定义材质使用的固定槽位）。
     *
     * @param binding group 3 内的 binding 编号
     * @param kind 资源类型
     * @param visibility 可见阶段
     * @param resource 绑定资源
     * @param options 采样器类型 / 贴图视图维度覆盖
     */
    protected addBindGroupEntryAt(
        binding: number,
        kind: MATERIAL_BIND_RESOURCE_KIND,
        visibility: number,
        resource: GPUBindingResource,
        options: { samplerType?: GPUSamplerBindingType; viewDimension?: VIEW_DIMENSION } = {}
    ): void {
        this._bindGroupEntries.push({ binding, resource });
        switch (kind) {
            case MATERIAL_BIND_RESOURCE_KIND.UBO:
                this._bindGroupLayoutEntries.push({ binding, visibility, buffer: { type: BUFFER_TYPE.UNIFORM } });
                break;
            case MATERIAL_BIND_RESOURCE_KIND.SAMPLER:
                this._bindGroupLayoutEntries.push({
                    binding,
                    visibility,
                    sampler: options.samplerType ? { type: options.samplerType } : {},
                });
                break;
            case MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D:
                this._bindGroupLayoutEntries.push({
                    binding,
                    visibility,
                    texture: { viewDimension: options.viewDimension ?? VIEW_DIMENSION.TWO_D },
                });
                break;
            case MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE:
                this._bindGroupLayoutEntries.push({
                    binding,
                    visibility,
                    texture: { viewDimension: options.viewDimension ?? VIEW_DIMENSION.CUBE },
                });
                break;
        }
    }

    public get bindGroupLayout(): GPUBindGroupLayout {
        if (!this._bindGroupLayoutRes) {
            this.createBindGroup();
        }
        return this._bindGroupLayoutRes!.layout;
    }

    public get albedoColor(): Color3 { return this._albedoColor; }

    /** albedoColor 的输入颜色空间。 */
    public get albedoColorSpace(): COLOR_SPACE { return this._albedoColorSpace; }

    public set albedoColorSpace(value: COLOR_SPACE) {
        if (this._albedoColorSpace === value) return;
        this._albedoColorSpace = value;
        this.invalidateFeatureKey();
    }

    /**
     * 收集 albedo 相关的 sRGB 解码开关（各材质在 getShaderCode 中调用）。
     *
     * - `DECODE_ALBEDO_COLOR_SRGB`：材质 `albedoColor` 按 sRGB 解码；
     * - `DECODE_ALBEDO_SRGB`：albedo 贴图按 sRGB 解码；
     * - 由 `context` 决定是否产生 define；
     */
    protected collectAlbedoSrgbDefines(
        defines: string[],
        context: MaterialShaderContext | undefined,
        textureColorSpace?: COLOR_SPACE | null,
        includeAlbedoColor = true
    ): void {
        if (!context) return;
        if (includeAlbedoColor && this._albedoColorSpace === COLOR_SPACE.SRGB) {
            defines.push('DECODE_ALBEDO_COLOR_SRGB');
        }
        if (textureColorSpace === COLOR_SPACE.SRGB) {
            defines.push('DECODE_ALBEDO_SRGB');
        }
    }

    /** 每实例颜色 sRGB 解码。 */
    protected collectInstanceColorSrgbDefines(
        defines: string[],
        context: MaterialShaderContext | undefined,
        hasInstanceColor: boolean,
        instanceColorSpace?: COLOR_SPACE | null
    ): void {
        if (!context || !hasInstanceColor) return;
        if ((instanceColorSpace ?? COLOR_SPACE.SRGB) === COLOR_SPACE.SRGB) {
            defines.push('DECODE_INSTANCE_COLOR_SRGB');
        }
    }

    /** 顶点颜色 sRGB 解码（仅用于 BasePoints / BaseLine 这类显式声明颜色空间的图元）。 */
    protected collectVertexColorSrgbDefines(
        defines: string[],
        context: MaterialShaderContext | undefined,
        hasVertexColors: boolean,
        vertexColorSpace?: COLOR_SPACE | null
    ): void {
        if (!context || !hasVertexColors) return;
        if ((vertexColorSpace ?? COLOR_SPACE.SRGB) === COLOR_SPACE.SRGB) {
            defines.push('DECODE_VERTEX_COLOR_SRGB');
        }
    }

    /**
     * 收集最终输出变换开关：
     * - HDR：OUTPUT_HDR（线性，OutputPass 处理）；
     * - LDR_SRGB / AUTO：OUTPUT_TONEMAP，直接写 Canvas 时追加 OUTPUT_SRGB。
     */
    protected collectOutputDefines(
        defines: string[],
        context: MaterialShaderContext | undefined
    ): void {
        if (!context) return;
        if (context.colorManagement.mode === COLOR_PIPELINE_MODE.HDR) {
            defines.push('OUTPUT_HDR');
            return;
        }
        defines.push('OUTPUT_TONEMAP');
        if (context.encodeOutput) {
            defines.push('OUTPUT_SRGB');
        }
    }

    public set albedoColor(color: Color3) {
        Algebra.Copy(color, this._albedoColor);
        this.queueUpdateParams();
    }

    public set opacity(opacity: number) {
        this._opacity = Math.max(0, Math.min(1, opacity));
        const wasTransparent = this._transparent;
        this._transparent = this._opacity < 1.0;
        this.blend = this._transparent;
        if (wasTransparent !== this._transparent) {
            this.invalidateFeatureKey();
        }
        this.queueUpdateParams();
    }

    public get opacity(): number { return this._opacity; }

    public get side(): MESH_MATERIAL_SIDE { return this._side; }

    /**
     * 面朝向（决定 cullMode）。变化会触发管线重建。
     * 供多趟绘制变体使用（如封口 mask 趟需要画背面 → `MESH_MATERIAL_SIDE.BACK`）。
     */
    public set side(value: MESH_MATERIAL_SIDE) {
        if (this._side === value) return;
        this._side = value;
        this.invalidateFeatureKey();
    }

    public get fogEnabled(): boolean { return this._fogEnabled; }

    /**
     * 材质级雾开关。
     * 关闭后该材质编译出的着色器不包含雾代码（不定义 `USE_FOG`），
     * 因此会改变管线特征签名并触发一次管线重建；用于 UI / 线框等需要排除雾的物体。
     */
    public set fogEnabled(value: boolean) {
        if (this._fogEnabled === value) return;
        this._fogEnabled = value;
        this.invalidateFeatureKey();
    }

    /**
     * 深度写覆盖。
     * - null（默认）：沿用视口 `depthOptions.depthWriteEnabled`；
     * - false：适合半透明粒子/特效，避免互相深度裁剪；
     * - true：强制写入深度。
     *
     * 变化会改变管线特征签名（缓存键），触发一次管线重建。
     */
    public get depthWriteEnabled(): Nullable<boolean> {
        return this._depthWriteEnabled;
    }

    public set depthWriteEnabled(value: Nullable<boolean>) {
        if (this._depthWriteEnabled === value) return;
        this._depthWriteEnabled = value;
        this.invalidateFeatureKey();
    }

    /**
     * 混合模式（仅在 `blend = true` 时生效）。
     * 变化会改变管线特征签名，触发一次管线重建。
     */
    public get blendMode(): BLEND_MODE {
        return this._blendMode;
    }

    public set blendMode(mode: BLEND_MODE) {
        if (this._blendMode === mode) return;
        this._blendMode = mode;
        this.invalidateFeatureKey();
    }

    /**
     * 是否写入颜色（默认 true）。
     * `false` 时管线 `writeMask = 0`，适合模板遮罩/封口 mask 趟：只写深度/模板，不写颜色。
     * 变化会改变管线特征签名。
     */
    public get colorWrite(): boolean {
        return this._colorWrite;
    }

    public set colorWrite(value: boolean) {
        if (this._colorWrite === value) return;
        this._colorWrite = value;
        this.invalidateFeatureKey();
    }

    /**
     * 深度比较覆盖。
     * - null（默认）：沿用视口 `depthOptions.depthCompare`；
     * - 其他值：该材质使用自己的比较函数（如 mask 趟用 `LESS`、封口面用 `ALWAYS`）。
     *
     * 变化会改变管线特征签名。
     */
    public get depthCompare(): Nullable<DEPTH_COMPARE_MODE> {
        return this._depthCompare;
    }

    public set depthCompare(value: Nullable<DEPTH_COMPARE_MODE>) {
        if (this._depthCompare === value) return;
        this._depthCompare = value;
        this.invalidateFeatureKey();
    }

    /** 语义化模板模式（进入管线特征签名） */
    public get stencilMode(): STENCIL_PASS_MODE {
        return this._stencilMode;
    }

    public set stencilMode(mode: STENCIL_PASS_MODE) {
        if (this._stencilMode === mode) return;
        this._stencilMode = mode;
        this.invalidateFeatureKey();
    }

    /** 是否启用模板（NONE 之外的所有模式） */
    public get stencilEnabled(): boolean {
        return this._stencilMode !== STENCIL_PASS_MODE.NONE;
    }

    /**
     * 动态模板参考值（0-255）。
     * WebGPU 通过 `RenderPassEncoder.setStencilReference` 按 draw 设置，
     * 因此修改它 **不会** 重建管线。
     */
    public get stencilReference(): number {
        return this._stencilReference;
    }

    public set stencilReference(value: number) {
        this._stencilReference = AbstractMaterial.clampStencilReference(value);
    }

    /** 当前材质 UBO 资源；尚未创建时为 `null`。低层子类通常绑定到 group 3 binding 0 或自定义 UBO 槽位。 */
    public get uniformBufferRes(): Nullable<GPUBufferResource> { return this._uniformBufferRes; }

    /**
     * 创建一个标准材质 uniform buffer 资源（`UNIFORM | COPY_DST`，自动注册到 ResourceManager）。
     *
     * @remarks
     * 仅创建并返回资源，不修改 `_uniformBufferRes`；用于额外 UBO（如独立参数 UBO）时由子类保存、
     * 在 `recreate()` 中调用 `recreate()` 并在 `destroy()` 中通过 `ResourceManager.instance.release()` 释放。
     * @param size 缓冲字节大小（默认 {@link UNIFORM_BUFFER_SIZE}）
     */
    protected createUniformBufferResource(size: number = UNIFORM_BUFFER_SIZE): GPUBufferResource {
        return new GPUBufferResource({
            size,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });
    }

    /**
     * 释放旧材质 UBO 并创建新的标准 UBO，随后调用 `updateMaterialParamsInternal()` 回放当前参数。
     *
     * @remarks
     * 推荐在 `initUniformBuffer()` 中调用：`this.initUniformBufferResource(size)`；
     * 资源已注册到 ResourceManager，设备丢失恢复时 `recreate()` 可自动重建并回放数据。
     * @param size 缓冲字节大小（默认 {@link UNIFORM_BUFFER_SIZE}；使用自定义 `MaterialUniformWriter` 时传 `writer.layout.size`）
     */
    protected initUniformBufferResource(size: number = UNIFORM_BUFFER_SIZE): void {
        if (this._uniformBufferRes) {
            ResourceManager.instance.release(this._uniformBufferRes);
        }
        this._uniformBufferRes = this.createUniformBufferResource(size);
        this.updateMaterialParamsInternal();
    }

    /**
     * 将数据写入当前材质 UBO；UBO 尚未创建时忽略。
     *
     * @remarks
     * 整块写入（`offset = 0` 且数据长度等于缓冲大小）会同步 `GPUBufferResource` 的 CPU 数据源，
     * 设备丢失恢复时可自动回放当前内容；部分区间写入需由子类自行维护并调用 `setSourceData()`。
     * @param data 要写入的数据
     * @param offset 目标字节偏移（默认 0）
     */
    protected writeUniformBufferData(data: ArrayBufferView, offset = 0): void {
        this._uniformBufferRes?.write(data, offset);
    }

    /**
     * uniform 数值变化后的刷新入口：UBO 已创建时立即调用 `updateMaterialParamsInternal()`。
     * 只上传数据，不重建管线、不失效 BindGroup。
     */
    protected queueUpdateParams(): void {
        if (this._uniformBufferRes) {
            this.updateMaterialParamsInternal();
        }
    }

    /**
     * 返回当前几何体 / 颜色上下文对应的完整 WGSL 源码。
     *
     * @remarks
     * 低层子类契约：
     * - 在编译 / 预处理前设置本次变体所需的自定义 `ShaderPublic` 占位符（顶点属性 location、自定义 binding 等）；
     * - 使用 `ShaderManager.get(...)` 或 `ShaderPreprocessor.process(source, defines, this._shaderPublic)` 生成最终 WGSL；
     * - 参与引擎颜色管理时，按 `context` 使用 `collectOutputDefines(defines, context)` 追加 `OUTPUT_*` define，
     *   并在 shader 中调用对应 helper（如 `finalizeColor`）或自行按约定完成转换；
     * - 返回值只依赖当前几何体 / 上下文 / 管线特征，不能包含每帧变化的 uniform 数值。
     *
     * @param geometry 当前可渲染几何体（用于按几何能力生成变体）
     * @param context 当前视口颜色管理上下文
     */
    public abstract getShaderCode(
        geometry: RenderableGeometry,
        context?: MaterialShaderContext
    ): string;

    /**
     * 返回当前几何体 / 颜色上下文下 `getShaderCode` 使用的 define 列表（用于管线诊断输出）。
     *
     * @remarks
     * 默认返回空数组。覆盖 `getShaderCode` 的内置 / 自定义材质应同步覆盖本方法，
     * 使 `PipelineManager` 在创建管线失败时能报告完整的 define 组合。
     */
    public getShaderDefines(
        geometry: RenderableGeometry,
        context?: MaterialShaderContext
    ): string[] {
        void geometry;
        void context;
        return [];
    }

    /**
     * 可选：返回该材质自定义阴影投射着色器来源（`null` 表示使用引擎标准阴影管线）。
     *
     * @remarks
     * 默认返回 `null`，内置材质与 `MaterialExtension` 均不覆盖。`ShaderMaterial` 在提供
     * `shadow` 配置时覆盖本方法。返回对象的 `signature` 会进入阴影 Pass 的管线缓存键；
     * 自定义阴影 shader 只能访问阴影 Pass 既有绑定组（group 0 阴影矩阵、group 1 骨骼）与
     * 几何顶点属性，不能访问主渲染材质 group 3 的 uniform / 贴图。
     * @param geometry 当前投射体几何（可用于按几何能力生成变体）
     */
    public getShadowShaderSource(geometry: RenderableGeometry): MaterialShadowShaderSource | null {
        void geometry;
        return null;
    }

    /**
     * 填充材质 group 3 的 BindGroup 布局与绑定条目。
     *
     * @remarks
     * 低层子类契约：
     * - 每次调用前 `_bindGroupEntries` / `_bindGroupLayoutEntries` 会被清空，子类需按固定槽位完整重建；
     * - 推荐使用 `addBindGroupEntryAt(binding, ...)` 指定 `MATERIAL_BINDING_SLOT` 中的槽位，
     *   使用自动递增的 `addBindGroupEntry(...)` 时不要混用固定编号，避免槽位错位；
     * - 缺失贴图 / 采样器使用 `resolveMaterialTextureView` / `resolveMaterialDefaultSampler` 回退；
     * - 绑定布局应保持固定（运行期不增删槽位）；需要变化时调用 `invalidateBindGroupLayout()`；
     * - 继承 `AbstractMeshMaterial` 且支持扩展时，在末尾调用 `appendExtensionBindGroupEntries()`。
     */
    protected abstract setBindGroupEntries(): void;

    /**
     * 创建材质 UBO 并初始化当前参数。
     *
     * @remarks
     * 推荐实现：
     * ```ts
     * protected initUniformBuffer(): void {
     *     this.initUniformBufferResource(); // 或传自定义 UBO 字节大小
     * }
     * ```
     * 必须使用 `GPUBufferResource`（或 `initUniformBufferResource`）以便保存 CPU 数据源、
     * 支持设备丢失恢复时回放当前参数；调用 `initUniformBufferResource()` 后会自动调用
     * `updateMaterialParamsInternal()`。
     */
    protected abstract initUniformBuffer(): void;

    /**
     * 将当前材质参数打包写入 `_uniformBufferRes`（以及子类自有的其他 GPU 资源）。
     *
     * @remarks
     * - 只更新 uniform 数据，不得调用 `needsUpdate()` / `invalidateFeatureKey()`；
     * - 推荐维护完整 CPU 暂存数据并整块写入（`writeUniformBufferData(data)`），
     *   以便 `GPUBufferResource` 记录数据源，设备丢失恢复时自动回放；
     * - UBO 尚未创建时应直接返回，避免初始化顺序问题；
     * - 子类若在 `recreate()` 中还有额外 GPU 资源（额外 UBO / 采样器等），需同时重建并回放。
     */
    protected abstract updateMaterialParamsInternal(): void;

    /**
     * 设备丢失恢复后重建材质 GPU 状态。
     * Uniform Buffer 由 ResourceManager 统一重建，这里重新上传参数并失效旧 BindGroup。
     *
     * @remarks
     * 独占布局会被释放并在下次创建 BindGroup 时重建；共享布局资源由 ResourceManager
     * 原地重建，这里保留引用与引用计数，避免设备恢复后共享缓存失联。
     *
     * 低层子类覆盖时：先重建自己额外创建的 GPU 资源并回放当前 CPU 数据，再调用
     * `super.recreate()`；非独占贴图不得在这里销毁或重建，由资产 / 调用方负责。
     */
    public recreate(): void {
        this._bindGroup = null;
        if (this._bindGroupLayoutRes && !this._bindGroupLayoutShared) {
            this._releaseBindGroupLayoutResource();
        }
        this._bindGroupEntries.length = 0;
        this._bindGroupLayoutEntries.length = 0;

        if (this._uniformBufferRes) {
            // 确保底层 Buffer 已在新设备上创建
            this._uniformBufferRes.recreate();
            this.updateMaterialParamsInternal();
        }

        this.needsUpdate();
    }

    /** 释放在进程内共享的材质绑定布局缓存（引擎销毁时调用）。 */
    public static clearSharedLayoutCache(): void {
        SharedMaterialLayoutCache.instance.clear();
    }

    /** 设备丢失恢复时重建全部已创建材质 */
    public static recreateAll(): void {
        for (const material of Array.from(AbstractMaterial._registry)) {
            try {
                material.recreate();
            } catch (error) {
                console.error(
                    `[AbstractMaterial] 材质 ${material.name} 重建失败`,
                    error
                );
            }
        }
    }

    /**
     * 销毁材质并释放其自有 GPU 资源。
     *
     * @remarks
     * 基类释放材质 UBO、BindGroup 布局与 `ShaderPublic`；低层子类覆盖时应先释放自己创建的
     * GPU 资源（额外 UBO / 采样器等），最后调用 `super.destroy()`。共享贴图归调用方所有，
     * 不应在此处销毁。
     */
    public destroy(): void {
        AbstractMaterial._registry.delete(this);
        if (this._uniformBufferRes) {
            ResourceManager.instance.release(this._uniformBufferRes);
            this._uniformBufferRes = null;
        }
        this._releaseBindGroupLayoutResource();
        this._bindGroup = null;
        this._shaderPublic.destroy();
    }
}