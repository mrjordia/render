import { AbstractMaterial, AbstractMaterialConfig } from "./abstract-material";
import {
    DEPTH_COMPARE_MODE,
    MATERIAL_BINDING_SLOT,
    MATERIAL_BIND_RESOURCE_KIND,
    MESH_MATERIAL_SIDE,
    STENCIL_PASS_MODE,
    TOPOLOGY,
    VERTEX_ATTRIBUTE_LOCATION,
    VIEW_DIMENSION,
} from '../constant';
import { AbstractMeshGeometry } from "../geometry/abstract-mesh-geometry";
import { SkinnedMeshGeometry } from "../geometry/skinned-mesh-geometry";
import { INSTANCE_SHADER_KEYS } from "../geometry/instance-buffer";
import { MATERIAL_UBO_ALPHA_TEST_FLOAT_OFFSET, MATERIAL_UBO_FLOATS, packClipPlanes } from "./clip-plane";
import type { Plane } from '../math/plane';
import type { RenderableGeometry } from '../geometry/renderable-geometry';
import { Nullable } from '../util/nullable';
import { GPUBufferResource } from '../core/resource/gpu-buffer-resource';
import { ResourceManager } from '../core/resource/resource-manager';
import type { GPUSamplerResource } from '../core/resource/gpu-sampler-resource';
import type { AbstractTexture } from '../texture/abstract-texture';
import {
    MaterialUniformWriter,
    compileMaterialResourceSchema,
    generateMaterialResourceWgsl,
} from './material-schema';
import type {
    CompiledMaterialResourceSchema,
    MaterialResourceSchema,
    MaterialTextureDecl,
    MaterialTextureSlotLayout,
    MaterialUniformFieldDecl,
    MaterialUniformInput,
} from './material-schema';
import {
    MATERIAL_FRAGMENT_HOOK_NAMES,
    MATERIAL_HOOKS,
    MATERIAL_HOOK_NAMES,
    MATERIAL_VERTEX_HOOK_NAMES,
} from './material-hooks';
import type {
    MaterialFragmentHookName,
    MaterialHookMaterialKind,
    MaterialHookName,
    MaterialVertexHookName,
} from './material-hooks';
import {
    createMaterialSamplerResource,
    resolveMaterialTextureView,
} from './material-layout';
import {
    MATERIAL_EXTENSION_UBO_STRUCT_NAME,
    MATERIAL_EXTENSION_UBO_VARIABLE_NAME,
    MATERIAL_EXTENSION_WGSL_PLACEHOLDER_KEY,
    getMaterialExtensionHookFunctionName,
    sanitizeMaterialExtensionName,
} from './material-extension';
import type {
    MaterialExtension,
    MaterialExtensionHandle,
    MaterialExtensionLifecycleContext,
} from './material-extension';

/**
 * 网格材质基础配置（面朝向、顶点 / 实例色、裁剪平面等）。
 * @group 材质
 */
export interface AbstractMeshMaterialConfig extends AbstractMaterialConfig {
    side: MESH_MATERIAL_SIDE;
    /** 是否把每实例颜色 alpha 乘进最终 alpha（默认 false，需配合 USE_INSTANCE_COLOR_ALPHA） */
    instanceColorAlpha?: boolean;
    /**
     * 是否启用几何体自带的每顶点颜色（默认 true）。
     * 仅在 `geometry.hasVertexColors` 成立时生效；关闭后可忽略导入资产里的 COLOR_0。
     */
    vertexColors?: boolean;
    /** 是否把顶点色 alpha 乘进最终 alpha（默认 false，需配合 USE_VERTEX_COLOR_ALPHA） */
    vertexColorAlpha?: boolean;
    /**
     * 世界空间裁剪平面（`dot(n, p) + d >= 0` 保留）。
     * 平面数量决定是否产生 `USE_CLIP_PLANES_WORLD` 着色器变体；
     * **平面数值/数量变化不会重建管线**（由 uniform 中的数量驱动循环）。
     */
    clipPlanes?: ReadonlyArray<Plane>;
    /**
     * 对象本地空间裁剪平面（普通网格=模型空间、蒙皮=骨架空间、实例批=批内本地空间）。
     * 是否非空决定 `USE_CLIP_PLANES_LOCAL` 变体（会额外输出 `positionObject` varying）。
     */
    localClipPlanes?: ReadonlyArray<Plane>;
    /** 多平面组合语义：false=并集（默认），true=交集 */
    clipIntersection?: boolean;
    /** 裁剪边缘 epsilon（默认 0） */
    clipEpsilon?: number;
}

/**
 * 绘制趟变体的覆盖项（`createPassVariant`）。
 * 只包含"会影响管线状态 / 排序"的字段，贴图与几何共享。
 */
export interface MaterialPassVariantOverrides {
    side?: MESH_MATERIAL_SIDE;
    colorWrite?: boolean;
    /** 是否参与混合（mask 趟通常关闭） */
    blend?: boolean;
    /** 是否启用顶点色（默认继承模板材质） */
    vertexColors?: boolean;
    /** 是否把顶点色 alpha 乘进最终 alpha（默认继承模板材质） */
    vertexColorAlpha?: boolean;
    depthWriteEnabled?: Nullable<boolean>;
    depthCompare?: Nullable<DEPTH_COMPARE_MODE>;
    stencilMode?: STENCIL_PASS_MODE;
    stencilReference?: number;
    /** 绘制顺序（= 最终 sortOrder 的一部分） */
    renderOrder?: number;
}

interface MaterialExtensionHookRecord<TName extends string = string> {
    readonly name: TName;
    readonly body: string;
}

interface MaterialExtensionRecord {
    readonly extension: MaterialExtension<any>;
    readonly safeName: string;
    readonly priority: number;
    readonly order: number;
    readonly uniformFields: readonly string[];
    readonly textureNames: readonly string[];
    readonly defines: readonly string[];
    readonly vertexHooks: ReadonlyArray<MaterialExtensionHookRecord<MaterialVertexHookName>>;
    readonly fragmentHooks: ReadonlyArray<MaterialExtensionHookRecord<MaterialFragmentHookName>>;
    state: unknown;
    handle: MaterialExtensionHandle<any>;
    removed: boolean;
}

/**
 * 网格材质抽象基类：在 {@link AbstractMaterial} 基础上处理顶点 / 实例 / 蒙皮 / 裁剪等网格专属逻辑。
 *
 * @remarks
 * 负责创建法线/顶点属性布局、实例矩阵与实例颜色绑定、裁剪平面 UBO 打包，
 * 并支持通过 `createPassVariant` 派生绘制趟变体（如模板 mask / 封口填充趟）。
 *
 * **MaterialExtension 契约（冻结）**
 *
 * 适用于 `MeshBasicMaterial`、`MeshLambertMaterial`、`MeshStandardMaterial`：
 * - 扩展由不可变定义 + 每材质运行时 uniform 状态组成；同一材质可叠加多个扩展，按 `priority`
 *   升序执行（数值越小越先执行，同优先级按注册顺序）。
 * - 扩展 `name` 在单个材质内唯一；重复添加同名扩展告警并忽略。资源 schema 非法或超限时拒绝整个扩展；
 *   当前材质不支持的钩子告警并忽略该钩子。
 * - 钩子以固定签名的 WGSL 函数体形式提供，引擎按扩展名生成唯一函数并注入调用；扩展提供的辅助代码
 *   不得与引擎公共符号或其他扩展重名。
 *
 * 可用钩子：
 * | 钩子 | 适用材质 | 语义 |
 * | --- | --- | --- |
 * | `vertexPosition(localPos: vec3f) -> vec3f` | 全部 | 蒙皮后、实例 / 世界矩阵前的模型空间位置 |
 * | `vertexNormal(localNormal: vec3f) -> vec3f` | Lambert / Standard | 蒙皮后、法线矩阵前的模型空间法线 |
 * | `vertexWorldPosition(worldPos: vec3f) -> vec3f` | 全部 | 实例 / 世界矩阵后、投影前的世界空间位置 |
 * | `fragmentAlbedo(albedo: vec3f) -> vec3f` | 全部 | 线性空间；贴图 / 材质色 / 实例色 / 顶点色合成后、光照前 |
 * | `fragmentNormal(normalWorld: vec3f) -> vec3f` | Lambert / Standard | 世界空间；法线贴图与背面翻转后、光照前 |
 * | `fragmentSurface(surface: vec3f) -> vec3f` | Standard | `x=metallic, y=roughness, z=ao`；贴图采样后、光照前 |
 * | `fragmentAfterLit(color: vec3f) -> vec3f` | 全部 | 线性空间；内置光照 / IBL / lightmap / ambient / emissive 后，雾与 `finalizeColor` 前 |
 * | `fragmentBeforeOutput(output: vec4f) -> vec4f` | 全部 | 雾与 `finalizeColor` 后、最终返回前（最终输出空间，用于 alpha / discard / 最终调整） |
 *
 * 扩展资源契约：
 * - `defines` 为存在性开关（支持 `#ifdef` / `#ifndef` 集合语义，不支持带值宏）；
 * - `uniforms` 支持 `f32 / i32 / u32 / vec2 / vec3 / vec4 / mat3 / mat4`（v1 不支持数组），
 *   合并进 group 3 binding 8 的独立参数 UBO；每材质独立运行时值，CPU 数据保留用于设备丢失恢复；
 * - `textures` 最多 4 个槽位（binding 9..12，2D / cube），可选独立采样器（binding 13..16）；
 *   未声明采样器时使用 binding 1 默认采样器（不自动采用 `texture.getSampler()`）；缺失贴图回退默认资源；
 *   `colorSpace` 作为元数据进入 `featureKey`，
 *   引擎不自动解码，扩展 shader 使用公共颜色转换函数处理；
 * - 扩展不拥有贴图；`clone()` 复制运行时 uniform 状态并共享贴图引用，`createPassVariant()` 保留扩展。
 *
 * 已知边界：扩展修改顶点位置或片元 discard 不会改变 `ShadowPass` 的投影几何，也不影响基于 CPU 几何的射线拾取；
 * `MaterialExtension` 不提供阴影覆盖，需要匹配阴影时请使用 `ShaderMaterial.shadow` 配置。
 *
 * **ShaderMaterial 契约（冻结）**
 *
 * `ShaderMaterial` 基于本类实现，提供完整的自定义顶点 / 片元 WGSL：
 * - 配置项：`vertexShader`、`fragmentShader`（WGSL 源码，使用预处理器子集）、`defines`、`uniforms`、
 *   `textures`、`features` 与继承自 {@link AbstractMaterial} 的渲染状态；
 * - 绑定与 uniform 布局沿用同一 group 3 槽位契约（0 基础 UBO / 1 默认采样器 / 8 自定义参数 UBO /
 *   9..12 自定义贴图 / 13..16 自定义采样器；17..24 为引擎内置贴图 / 采样器槽，自定义材质不得占用）；
 *   由 schema 自动生成 WGSL 声明与 BindGroupLayout，
 *   用户不手写 binding 编号；内置材质专用槽位 2..7 不可用；
 * - 引擎自动 `#include` `common/binding/basic-ubo`、`common/binding/texture-sampler`，
 *   `colorOutput: 'engine'` 时自动 `#include` `common/method/tonemap`；保留 WGSL 标识符
 *   `ubo`、`textureSampler`、`materialParams`（贴图变量名 / `<贴图名>Sampler` 不得冲突）；
 * - `features.vertex` 支持 `skinning`、`instancing`、`instanceColor`、`vertexColors`、`tangents`、`uv2`；
 *   `features.fragment` 支持 `fog`、`clipping`、`colorOutput`（`'engine'` / `'raw'`）。引擎按声明追加
 *   对应 define、填充标准属性 location 占位符，并在几何体不具备对应属性时给出明确校验错误；
 * - 公共能力通过公共 chunk 接入（裁剪 `common/method/clip-planes`、雾 `common/method/fog`、
 *   灯光 / 接收阴影 / IBL `common/binding/light-in` / `common/method/calculate-shadow`
 *   （`calculateShadowWithNormal` 支持法线偏移）/ `common/binding/environment` 等），
 *   允许用户自写光照循环或完全替换光照模型；
 * - `colorOutput: 'engine'` 时引擎按 `MaterialShaderContext` 注入 `OUTPUT_HDR` / `OUTPUT_TONEMAP` /
 *   `OUTPUT_SRGB` 并提供 `finalizeColor`，用户 shader 调用该 helper 完成色调映射 / 编码；
 *   `'raw'` 表示不注入输出 define / helper，用户自行负责输出空间，在 HDR / 后处理视口下需自行保证一致性；
 * - `ShaderMaterial` 不再叠加 `MaterialExtension`（`addExtension` 告警并返回 `null`）；
 * - 同样遵守 `clone()` / `createPassVariant()` / 设备丢失恢复契约；`passMaterials` 与 `ClipCapComponent`
 *   可直接配合使用（`ClipCapComponent` 目标材质需开启 `features.fragment.clipping` 并在 shader 中裁剪）；
 *   顶点位移与片元 discard 默认不改变 `ShadowPass` 投射几何，`Viewport.pick` / `Raycaster` 仍基于 CPU 几何
 *   （可用 `IntersectorRegistry` 注册自定义 `RayIntersector`）；
 * - 可选 `shadow` 配置可覆盖阴影投射 shader（自定义顶点位移 / alpha discard 匹配）：仅复用阴影 Pass
 *   既有绑定组（group 0 阴影矩阵、group 1 骨骼）与几何顶点属性，不能访问材质 group 3 资源；
 *   未提供时回退标准阴影管线。
 *
 * **低层网格材质子类契约（逃生舱）**
 *
 * 需要完全自定义网格材质且无法用 `MaterialExtension` / `ShaderMaterial` 表达时，可直接继承本类：
 * - 材质 UBO 使用 `_materialUboData`（544B 暂存）+ `writeClipPlaneUniformData()` + `writeMaterialUbo()`；
 *   `initUniformBuffer()` 调用 `initUniformBufferResource()`，`updateMaterialParamsInternal()` 仅在
 *   `_uniformBufferRes` 存在时整块上传；
 * - 绑定继续遵守 group 3 冻结槽位：binding 0 基础 UBO、1 默认采样器、2..7 内置贴图、8 扩展 / 自定义 UBO、
 *   9..12 自定义贴图、13..16 自定义采样器、17..24 引擎内置贴图 / 采样器槽（材质作者不得占用）；
 *   缺失资源用 `resolveMaterialTextureView` / `resolveMaterialTextureSampler` /
 *   `resolveMaterialDefaultSampler` 回退；需要独立参数 UBO 时复用 `MaterialUniformWriter` 与
 *   `MaterialBindGroupLayoutBuilder`；
 * - define 收集使用 `collectClipDefines` / `collectVertexColorDefines` / `collectOutputDefines`；
 *   扩展相关 define / WGSL / 绑定 / 克隆分别调用 `collectExtensionDefines`、`prepareMaterialExtensionWgsl`、
 *   `appendExtensionBindGroupEntries`、`cloneExtensionsTo`；
 * - 影响管线的开关（裁剪有无、顶点色、侧面、颜色空间、扩展变化等）必须进入 `featureKey`；
 *   uniform 数值更新只调用 `queueUpdateParams()`；
 * - `clone()` 必须复制全部材质状态、裁剪平面与扩展，创建独立 UBO / BindGroup 并共享贴图；
 *   `destroy()` 先释放自有资源再调用 `super.destroy()`；`recreate()` 重放额外 GPU 资源后调用 `super.recreate()`。
 *
 * 最小实现骨架：
 * ```ts
 * class FlatTintMaterial extends AbstractMeshMaterial {
 *     public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
 *         const defines: string[] = [];
 *         if (geometry.isSkinned) defines.push('USE_SKINNING');
 *         if (geometry.isInstanced) defines.push('USE_INSTANCING');
 *         if (this.fogEnabled) defines.push('USE_FOG');
 *         this.collectClipDefines(defines);
 *         this.collectVertexColorDefines(defines, geometry);
 *         this.collectOutputDefines(defines, context);
 *         this.collectExtensionDefines(defines);
 *         return defines;
 *     }
 *
 *     public getShaderCode(geometry: RenderableGeometry, context?: MaterialShaderContext): string {
 *         this.prepareMaterialExtensionWgsl();
 *         return ShaderManager.get(
 *             ['basic/vertex', 'basic/fragment'],
 *             this.getShaderDefines(geometry, context),
 *             this._shaderPublic,
 *         );
 *     }
 *
 *     protected initUniformBuffer(): void { this.initUniformBufferResource(); }
 *     protected updateMaterialParamsInternal(): void {
 *         if (!this._uniformBufferRes) return;
 *         const data = this._materialUboData;
 *         data.fill(0);
 *         data[0] = this._albedoColor.r;
 *         data[1] = this._albedoColor.g;
 *         data[2] = this._albedoColor.b;
 *         data[3] = this._opacity;
 *         this.writeClipPlaneUniformData();
 *         this.writeMaterialUbo();
 *     }
 *     protected setBindGroupEntries(): void {
 *         this.addBindGroupEntry(
 *             MATERIAL_BIND_RESOURCE_KIND.UBO,
 *             GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
 *             { buffer: this._uniformBufferRes!.buffer, offset: 0, size: UNIFORM_BUFFER_SIZE },
 *         );
 *         this.addBindGroupEntry(
 *             MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
 *             GPUShaderStage.FRAGMENT,
 *             resolveMaterialDefaultSampler(),
 *         );
 *         this.appendExtensionBindGroupEntries();
 *     }
 *     // clone(): 复制状态 / 裁剪平面 / 扩展，创建独立 UBO 与 BindGroup 并调用 cloneExtensionsTo()
 * }
 * ```
 * @group 材质
 */
export abstract class AbstractMeshMaterial extends AbstractMaterial {

    public static readonly BINDING_TEXTURE_ALBEDO = 2;
    public static readonly BINDING_TEXTURE_ALBEDO_KEY = 'bindingMaterialTextureAlbedo';
    public static readonly BINDING_SAMPLER_ALBEDO = MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START;

    /** 实例矩阵 4 列与实例颜色的 shader location 占位符键 */
    public static readonly INSTANCE_MATRIX_0_LOCATION_KEY = INSTANCE_SHADER_KEYS.MATRIX_0;
    public static readonly INSTANCE_MATRIX_1_LOCATION_KEY = INSTANCE_SHADER_KEYS.MATRIX_1;
    public static readonly INSTANCE_MATRIX_2_LOCATION_KEY = INSTANCE_SHADER_KEYS.MATRIX_2;
    public static readonly INSTANCE_MATRIX_3_LOCATION_KEY = INSTANCE_SHADER_KEYS.MATRIX_3;
    public static readonly INSTANCE_COLOR_LOCATION_KEY = INSTANCE_SHADER_KEYS.COLOR;

    /** 是否把每实例颜色 alpha 乘进最终 alpha（网格粒子淡出；默认关闭以保持兼容） */
    protected _instanceColorAlpha = false;

    /** 是否启用几何体自带的每顶点颜色（默认开启；仅在几何体携带时生效） */
    protected _vertexColors = true;
    /** 是否把顶点色 alpha 乘进最终 alpha（默认关闭，避免不透明物体被意外变透明） */
    protected _vertexColorAlpha = false;
    /**
     * 内置网格材质的 alpha 测试阈值；`0` 表示关闭。
     * 仅 Basic / Lambert / Standard 的片元自动执行 discard；ShaderMaterial 需自行处理。
     */
    protected _alphaTest = 0;

    /** 世界空间裁剪平面（引用语义：移动平面后请调用 {@link updateClipPlanes}） */
    protected _clipPlanes: Plane[] = [];
    /** 对象本地空间裁剪平面 */
    protected _localClipPlanes: Plane[] = [];
    /** 多平面组合语义：false=并集，true=交集（仅写 uniform，不改变管线） */
    protected _clipIntersection = false;
    /** 裁剪边缘 epsilon（仅写 uniform） */
    protected _clipEpsilon = 0;
    /**
     * 材质 UBO 全量暂存（544B / 136 floats）。
     * 子类先填 albedo/PBR 参数，再调用 {@link writeClipPlaneUniformData} 与 {@link writeMaterialUbo}，
     * 以"整块写入"的方式保证设备丢失恢复时可以回放当前内容。
     */
    protected readonly _materialUboData = new Float32Array(MATERIAL_UBO_FLOATS);

    private readonly _extensionRecords: MaterialExtensionRecord[] = [];
    private _extensionOrderCounter = 0;
    private _extensionUniformWriter: Nullable<MaterialUniformWriter> = null;
    private _extensionCompiledResources: Nullable<CompiledMaterialResourceSchema> = null;
    private readonly _extensionTextureValues = new Map<string, AbstractTexture | null>();
    private _extensionUboRes: Nullable<GPUBufferResource> = null;
    private readonly _extensionSamplerRes = new Map<string, GPUSamplerResource>();
    private _extensionWgslPrelude = '';
    private _extensionDefines: string[] = [];
    private _extensionFeatureSignature = '';

    /**
     * 当前内置网格材质类别（用于 MaterialExtension 钩子支持校验；由内置材质覆写）。
     */
    protected get extensionMaterialKind(): MaterialHookMaterialKind {
        return 'basic';
    }

    constructor(config: Partial<AbstractMeshMaterialConfig> = {}) {
        super(config);
        this._instanceColorAlpha = config.instanceColorAlpha ?? false;
        this._vertexColors = config.vertexColors ?? true;
        this._vertexColorAlpha = config.vertexColorAlpha ?? false;
        this._shaderPublic.set(AbstractMeshMaterial.BINDING_TEXTURE_ALBEDO_KEY, AbstractMeshMaterial.BINDING_TEXTURE_ALBEDO);
        this._shaderPublic.set(AbstractMeshGeometry.UV_LOCATION_KEY, AbstractMeshGeometry.UV_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.NORMAL_LOCATION_KEY, AbstractMeshGeometry.NORMAL_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.TANGENT_LOCATION_KEY, AbstractMeshGeometry.TANGENT_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.COLOR_LOCATION_KEY, AbstractMeshGeometry.COLOR_LOCATION);
        this._shaderPublic.set(AbstractMeshGeometry.UV2_LOCATION_KEY, AbstractMeshGeometry.UV2_LOCATION);
        this._shaderPublic.set(SkinnedMeshGeometry.JOINTS_LOCATION_KEY, SkinnedMeshGeometry.JOINTS_LOCATION);
        this._shaderPublic.set(SkinnedMeshGeometry.WEIGHTS_LOCATION_KEY, SkinnedMeshGeometry.WEIGHTS_LOCATION);
        this._shaderPublic.set(AbstractMeshMaterial.INSTANCE_MATRIX_0_LOCATION_KEY, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_0);
        this._shaderPublic.set(AbstractMeshMaterial.INSTANCE_MATRIX_1_LOCATION_KEY, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_1);
        this._shaderPublic.set(AbstractMeshMaterial.INSTANCE_MATRIX_2_LOCATION_KEY, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_2);
        this._shaderPublic.set(AbstractMeshMaterial.INSTANCE_MATRIX_3_LOCATION_KEY, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_MATRIX_3);
        this._shaderPublic.set(AbstractMeshMaterial.INSTANCE_COLOR_LOCATION_KEY, VERTEX_ATTRIBUTE_LOCATION.INSTANCE_COLOR);
        this._side = config.side ?? MESH_MATERIAL_SIDE.FRONT;
        // 裁剪平面：直接拷贝引用数组（外部数组后续变化不影响材质），平面对象本身按引用共享
        this._clipPlanes = config.clipPlanes ? Array.from(config.clipPlanes) : [];
        this._localClipPlanes = config.localClipPlanes ? Array.from(config.localClipPlanes) : [];
        this._clipIntersection = config.clipIntersection ?? false;
        this._clipEpsilon = config.clipEpsilon ?? 0;
    }

    /**
     * 网格材质默认使用三角形列表拓扑；特殊拓扑请继承 `AbstractMaterial` 并返回对应 `TOPOLOGY`。
     */
    public get topology(): TOPOLOGY {
        return TOPOLOGY.TRIANGLE_LIST;
    }

    /**
     * 每实例颜色 alpha 开关。
     * 开启后片元会把 `instanceColor.a` 乘进最终 alpha（并在接近 0 时 discard）；
     * 会改变管线特征签名，需与 `geometry.hasInstanceColor` 同时成立才生效。
     */
    public get instanceColorAlpha(): boolean {
        return this._instanceColorAlpha;
    }

    public set instanceColorAlpha(value: boolean) {
        if (this._instanceColorAlpha === value) return;
        this._instanceColorAlpha = value;
        this.invalidateFeatureKey();
    }

    /**
     * 是否启用几何体自带的每顶点颜色（默认 true）。
     * 仅在几何体 `hasVertexColors` 时生效（`USE_VERTEX_COLOR`）；切换会重建一次管线。
     */
    public get vertexColors(): boolean {
        return this._vertexColors;
    }

    public set vertexColors(value: boolean) {
        if (this._vertexColors === value) return;
        this._vertexColors = value;
        this.invalidateFeatureKey();
    }

    /**
     * 是否把顶点色 alpha 乘进最终 alpha（默认 false）。
     * 只有 `vertexColors` 生效且材质透明时才有实际效果；切换会重建一次管线。
     */
    public get vertexColorAlpha(): boolean {
        return this._vertexColorAlpha;
    }

    public set vertexColorAlpha(value: boolean) {
        if (this._vertexColorAlpha === value) return;
        this._vertexColorAlpha = value;
        this.invalidateFeatureKey();
    }

    /** 世界空间裁剪平面（只读视图；移动平面后请调用 {@link updateClipPlanes}） */
    public get clipPlanes(): ReadonlyArray<Plane> { return this._clipPlanes; }

    /**
     * 设置世界空间裁剪平面。
     * 仅"空 ↔ 非空"切换会失效管线特征签名（产生/移除 `USE_CLIP_PLANES_WORLD` 变体）；
     * 平面数量与数值变化只写 uniform，不会重建管线。
     */
    public set clipPlanes(planes: ReadonlyArray<Plane> | null | undefined) {
        this.setPlaneList(planes, false);
    }

    /** 对象本地空间裁剪平面（只读视图） */
    public get localClipPlanes(): ReadonlyArray<Plane> { return this._localClipPlanes; }

    /** 设置对象本地空间裁剪平面（语义同 {@link clipPlanes}，影响 `USE_CLIP_PLANES_LOCAL`） */
    public set localClipPlanes(planes: ReadonlyArray<Plane> | null | undefined) {
        this.setPlaneList(planes, true);
    }

    public addClipPlane(plane: Plane): void {
        if (this._clipPlanes.indexOf(plane) !== -1) return;
        const wasEmpty = this._clipPlanes.length === 0;
        this._clipPlanes.push(plane);
        if (wasEmpty) this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    public removeClipPlane(plane: Plane): void {
        const index = this._clipPlanes.indexOf(plane);
        if (index === -1) return;
        this._clipPlanes.splice(index, 1);
        if (this._clipPlanes.length === 0) this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    public clearClipPlanes(): void {
        if (this._clipPlanes.length === 0) return;
        this._clipPlanes.length = 0;
        this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    public addLocalClipPlane(plane: Plane): void {
        if (this._localClipPlanes.indexOf(plane) !== -1) return;
        const wasEmpty = this._localClipPlanes.length === 0;
        this._localClipPlanes.push(plane);
        if (wasEmpty) this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    public removeLocalClipPlane(plane: Plane): void {
        const index = this._localClipPlanes.indexOf(plane);
        if (index === -1) return;
        this._localClipPlanes.splice(index, 1);
        if (this._localClipPlanes.length === 0) this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    public clearLocalClipPlanes(): void {
        if (this._localClipPlanes.length === 0) return;
        this._localClipPlanes.length = 0;
        this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    /** 是否启用世界空间裁剪（对应编译开关 `USE_CLIP_PLANES_WORLD`） */
    public get hasWorldClipPlanes(): boolean { return this._clipPlanes.length > 0; }

    /** 是否启用对象本地空间裁剪（对应编译开关 `USE_CLIP_PLANES_LOCAL`） */
    public get hasLocalClipPlanes(): boolean { return this._localClipPlanes.length > 0; }

    /** 多平面组合语义：false=并集（任一平面外即丢弃），true=交集（全部平面外才丢弃） */
    public get clipIntersection(): boolean { return this._clipIntersection; }

    /** 切换组合语义只写 uniform，不重建管线 */
    public set clipIntersection(value: boolean) {
        if (this._clipIntersection === value) return;
        this._clipIntersection = value;
        this.queueUpdateParams();
    }

    /** 裁剪边缘 epsilon（世界单位，用于抑制共面 z-fighting） */
    public get clipEpsilon(): number { return this._clipEpsilon; }

    public set clipEpsilon(value: number) {
        const next = typeof value === 'number' && Number.isFinite(value) ? Math.max(0, value) : 0;
        if (this._clipEpsilon === next) return;
        this._clipEpsilon = next;
        this.queueUpdateParams();
    }

    /**
     * 平面数值被外部修改后手动刷新 uniform（例如每帧移动剖切面）。
     * 只上传数据，不重建管线、不失效 BindGroup。
     */
    public updateClipPlanes(): void {
        this.queueUpdateParams();
    }

    /**
     * 顶点着色器是否需要输出世界坐标。
     * 雾效与世界空间裁剪共用同一个 `positionWorld` varying；
     * basic 等默认不输出该值的材质用它派生 `USE_WORLD_POSITION`。
     */
    protected get needsWorldPositionVarying(): boolean {
        return this._fogEnabled || this.hasWorldClipPlanes;
    }

    /** 收集裁剪相关的编译开关（各材质在 getShaderCode 中调用） */
    protected collectClipDefines(defines: string[]): void {
        if (this.hasWorldClipPlanes) defines.push('USE_CLIP_PLANES_WORLD');
        if (this.hasLocalClipPlanes) defines.push('USE_CLIP_PLANES_LOCAL');
    }

    /**
     * 收集顶点色相关的编译开关（各网格材质在 getShaderCode 中调用）。
     *
     * 仅当“材质开启顶点色”且“几何体真正携带颜色”时才产生 define，
     * 保证不会出现“有 USE_VERTEX_COLOR 却没有 location 11 属性”的管线校验失败。
     */
    protected collectVertexColorDefines(defines: string[], geometry: RenderableGeometry): void {
        if (!this._vertexColors || !geometry.hasVertexColors) return;
        defines.push('USE_VERTEX_COLOR');
        if (this._vertexColorAlpha) defines.push('USE_VERTEX_COLOR_ALPHA');
    }

    private setPlaneList(planes: ReadonlyArray<Plane> | null | undefined, local: boolean): void {
        const next = planes ? Array.from(planes) : [];
        const current = local ? this._localClipPlanes : this._clipPlanes;
        const hadPlanes = current.length > 0;
        current.length = 0;
        for (let i = 0; i < next.length; i++) current.push(next[i]);
        if (hadPlanes !== (current.length > 0)) this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    /** 把当前裁剪平面打包进材质 UBO 暂存区（子类写 uniform 前调用） */
    protected writeClipPlaneUniformData(): void {
        packClipPlanes(this._clipPlanes, this._localClipPlanes, this._materialUboData, {
            intersection: this._clipIntersection,
            epsilon: this._clipEpsilon,
        });
    }

    /**
     * 规范化 alphaTest 阈值：仅保留有限数值并钳制到 `[0, 1]`。
     * @param value 原始阈值；非有限 / 非数值回退为 0
     */
    protected normalizeAlphaTest(value: number | undefined): number {
        if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
        return Math.max(0, Math.min(1, value));
    }

    /**
     * 更新内置网格材质的 alphaTest 阈值。
     * 阈值在 0 与 `> 0` 之间切换会改变 alpha 相关编译开关，需失效管线特征签名；
     * 仅阈值数值变化时只更新材质 UBO。
     */
    protected setAlphaTestValue(value: number): void {
        const next = this.normalizeAlphaTest(value);
        if (this._alphaTest === next) return;
        const wasEnabled = this._alphaTest > 0;
        this._alphaTest = next;
        if (wasEnabled !== (next > 0)) {
            this.invalidateFeatureKey();
        }
        this.queueUpdateParams();
    }

    /**
     * 收集 alpha 测试 / albedo 贴图 alpha 相关编译开关（内置 Basic / Lambert / Standard 调用）。
     * - `USE_ALBEDO_ALPHA`：transparent 或 alphaTest 开启时把 albedo 贴图 alpha 乘入最终 alpha；
     * - `USE_ALPHA_TEST`：启用阈值 discard；
     * - `ALPHA_TEST_OPAQUE_OUTPUT`：非 transparent 的 cutout 通过测试后强制输出 alpha 1。
     */
    protected collectAlphaTestDefines(defines: string[]): void {
        if (this._transparent || this._alphaTest > 0) {
            defines.push('USE_ALBEDO_ALPHA');
        }
        if (this._alphaTest > 0) {
            defines.push('USE_ALPHA_TEST');
            if (!this._transparent) {
                defines.push('ALPHA_TEST_OPAQUE_OUTPUT');
            }
        }
    }

    /** 将 alphaTest 阈值写入材质 UBO 暂存区（Basic / Lambert / Standard 共用 float 78）。 */
    protected writeAlphaTestUniformData(): void {
        this._materialUboData[MATERIAL_UBO_ALPHA_TEST_FLOAT_OFFSET] = this._alphaTest;
    }

    /**
     * 一次性写入完整材质 UBO（544B，offset 0）。
     * 整块写入会让 `GPUBufferResource` 记录数据源，设备丢失恢复时可自动回放。
     */
    protected writeMaterialUbo(): void {
        if (!this._uniformBufferRes) return;
        this._uniformBufferRes.write(this._materialUboData, 0);
    }

    /**
     * 复制材质：贴图按引用共享、裁剪平面数组复制。
     * 用于生成绘制趟变体或需要独立管线状态的副本。
     */
    public abstract clone(): AbstractMeshMaterial;

    /**
     * 生成绘制趟变体：复制本材质并覆盖管线/排序状态。
     * 变体拥有独立 UBO 与 BindGroup，但共享贴图；销毁时调用 `destroy()`（不会销毁共享贴图）。
     *
     * 典型用法（封口 mask 趟）：
     * ```ts
     * const mask = material.createPassVariant({
     *     side: MESH_MATERIAL_SIDE.BACK,
     *     colorWrite: false, blend: false,
     *     depthWriteEnabled: false, depthCompare: DEPTH_COMPARE_MODE.LESS,
     *     stencilMode: STENCIL_PASS_MODE.MASK_WRITE, renderOrder: 1000,
     * });
     * ```
     */
    public createPassVariant(overrides: MaterialPassVariantOverrides = {}): AbstractMeshMaterial {
        const variant = this.clone();
        if (overrides.side !== undefined) variant.side = overrides.side;
        if (overrides.colorWrite !== undefined) variant.colorWrite = overrides.colorWrite;
        if (overrides.blend !== undefined) variant.blend = overrides.blend;
        if (overrides.vertexColors !== undefined) variant.vertexColors = overrides.vertexColors;
        if (overrides.vertexColorAlpha !== undefined) variant.vertexColorAlpha = overrides.vertexColorAlpha;
        if (overrides.depthWriteEnabled !== undefined) variant.depthWriteEnabled = overrides.depthWriteEnabled;
        if (overrides.depthCompare !== undefined) variant.depthCompare = overrides.depthCompare;
        if (overrides.stencilMode !== undefined) variant.stencilMode = overrides.stencilMode;
        if (overrides.stencilReference !== undefined) variant.stencilReference = overrides.stencilReference;
        if (overrides.renderOrder !== undefined) variant.renderOrder = overrides.renderOrder;
        return variant;
    }

    /** 当前已挂载扩展名称（按注册顺序）。 */
    public get extensionNames(): ReadonlyArray<string> {
        return this._extensionRecords.filter(record => !record.removed).map(record => record.extension.name);
    }

    /**
     * 添加材质扩展。
     *
     * @remarks
     * - 重复名称 / 归一化后标识符冲突 / 资源字段或贴图名冲突 / schema 非法时告警并返回 `null`；
     * - 当前材质不支持的钩子告警并忽略该钩子；
     * - 成功后会重建扩展 WGSL 与资源布局，并使 `featureKey` / BindGroupLayout 失效。
     * @param extension 扩展定义（挂载后视为不可变）
     * @returns 扩展操作句柄；失败返回 `null`
     */
    public addExtension<TState = unknown>(extension: MaterialExtension<TState>): MaterialExtensionHandle<TState> | null {
        const record = this._createExtensionRecord(extension as MaterialExtension<any>);
        if (!record) return null;
        this._extensionRecords.push(record);
        this._rebuildExtensionCaches();
        this._notifyExtensionAttach(record);
        return record.handle as MaterialExtensionHandle<TState>;
    }

    /** 按名称移除已挂载扩展；找到并移除返回 `true`。 */
    public removeExtension(name: string): boolean {
        const record = this._findExtensionRecord(name);
        if (!record) return false;
        record.removed = true;
        const index = this._extensionRecords.indexOf(record);
        if (index !== -1) this._extensionRecords.splice(index, 1);
        this._notifyExtensionDetach(record);
        this._rebuildExtensionCaches();
        return true;
    }

    /** 按名称获取扩展操作句柄；不存在返回 `null`。 */
    public getExtension<TState = unknown>(name: string): MaterialExtensionHandle<TState> | null {
        const record = this._findExtensionRecord(name);
        return record ? record.handle as MaterialExtensionHandle<TState> : null;
    }

    /** 将扩展 define 追加到着色器 define 列表（内置材质 `_collectDefines` 调用）。 */
    protected collectExtensionDefines(defines: string[]): void {
        for (const define of this._extensionDefines) {
            defines.push(define);
        }
    }

    /** 将扩展 WGSL 前置代码写入 ShaderPublic 占位符（内置材质 `getShaderCode` 在编译前调用）。 */
    protected prepareMaterialExtensionWgsl(): void {
        this._shaderPublic.set(MATERIAL_EXTENSION_WGSL_PLACEHOLDER_KEY, this._extensionWgslPrelude);
    }

    /**
     * 将扩展资源绑定项追加到当前模板的 BindGroup 布局与条目。
     *
     * @remarks
     * 低层网格子类若希望支持 `MaterialExtension`，必须在 `setBindGroupEntries()` 写完基础绑定后调用本方法，
     * 并在 define / shader / clone 流程中配套调用 `collectExtensionDefines()`、
     * `prepareMaterialExtensionWgsl()` 与 `cloneExtensionsTo()`。
     */
    protected appendExtensionBindGroupEntries(): void {
        if (this._extensionRecords.length === 0 || !this._extensionCompiledResources) return;
        const compiled = this._extensionCompiledResources;
        const uboRes = this._ensureExtensionUboResource();
        if (uboRes && this._extensionUniformWriter) {
            this.addBindGroupEntryAt(
                MATERIAL_BINDING_SLOT.EXTENSION_UBO,
                MATERIAL_BIND_RESOURCE_KIND.UBO,
                GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                { buffer: uboRes.buffer, offset: 0, size: this._extensionUniformWriter.layout.size }
            );
        }
        for (const slot of compiled.textures) {
            const texture = this._extensionTextureValues.has(slot.name)
                ? this._extensionTextureValues.get(slot.name) ?? null
                : slot.texture ?? null;
            const view = resolveMaterialTextureView({ kind: slot.kind, texture });
            this.addBindGroupEntryAt(
                slot.binding,
                slot.kind === 'cube' ? MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE : MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
                GPUShaderStage.FRAGMENT,
                view,
                { viewDimension: slot.kind === 'cube' ? VIEW_DIMENSION.CUBE : VIEW_DIMENSION.TWO_D }
            );
            if (slot.hasCustomSampler) {
                const samplerRes = this._ensureExtensionSamplerResource(slot);
                this.addBindGroupEntryAt(
                    slot.samplerBinding,
                    MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
                    GPUShaderStage.FRAGMENT,
                    samplerRes.sampler,
                    { samplerType: slot.samplerType }
                );
            }
        }
    }

    /**
     * 将本材质的扩展定义、状态与运行时值（uniform / 贴图引用）复制到目标材质。
     *
     * @remarks
     * 低层网格子类的 `clone()` 必须调用本方法，保证 `createPassVariant()` 与 `passMaterials` 保留扩展。
     */
    protected cloneExtensionsTo(target: AbstractMeshMaterial): void {
        const sourceRecords = this._extensionRecords.filter(record => !record.removed);
        if (sourceRecords.length === 0) return;
        const clonedRecords: MaterialExtensionRecord[] = [];
        for (const source of sourceRecords) {
            let clonedState: unknown;
            try {
                clonedState = source.extension.cloneState
                    ? source.extension.cloneState(source.state)
                    : source.state;
            } catch (error) {
                console.warn(`[MaterialExtension] 扩展 "${source.extension.name}" cloneState 失败，将共享原状态`, error);
                clonedState = source.state;
            }
            const record = target._createExtensionRecord(source.extension, { value: clonedState }, source);
            if (!record) continue;
            target._extensionRecords.push(record);
            clonedRecords.push(record);
        }
        target._rebuildExtensionCaches();
        if (this._extensionUniformWriter && target._extensionUniformWriter) {
            for (const field of this._extensionUniformWriter.layout.fields) {
                if (target._extensionUniformWriter.layout.fieldMap.has(field.name)) {
                    target._extensionUniformWriter.set(field.name, this._extensionUniformWriter.get(field.name) as MaterialUniformInput);
                }
            }
        }
        for (const [name, texture] of this._extensionTextureValues) {
            if (target._extensionTextureValues.has(name)) {
                target._extensionTextureValues.set(name, texture);
            }
        }
        for (const record of clonedRecords) {
            target._notifyExtensionAttach(record);
        }
        target.invalidateBindGroup();
    }

    private _findExtensionRecord(name: string): MaterialExtensionRecord | null {
        for (const record of this._extensionRecords) {
            if (!record.removed && record.extension.name === name) return record;
        }
        return null;
    }

    private static _compareExtensionRecords(a: MaterialExtensionRecord, b: MaterialExtensionRecord): number {
        if (a.priority !== b.priority) return a.priority - b.priority;
        return a.order - b.order;
    }

    private static _hashText(text: string): string {
        let hash = 0x811c9dc5;
        for (let i = 0; i < text.length; i++) {
            hash ^= text.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return (hash >>> 0).toString(16);
    }

    private static _buildMergedExtensionResourceSchema(
        records: ReadonlyArray<MaterialExtensionRecord>
    ): MaterialResourceSchema {
        const uniforms: Record<string, MaterialUniformFieldDecl> = {};
        const textures: Record<string, MaterialTextureDecl> = {};
        for (const record of records) {
            const ext = record.extension;
            if (ext.uniforms) {
                for (const key of Object.keys(ext.uniforms)) {
                    uniforms[key] = ext.uniforms[key];
                }
            }
            if (ext.textures) {
                for (const key of Object.keys(ext.textures)) {
                    textures[key] = ext.textures[key];
                }
            }
        }
        return { uniforms, textures };
    }

    private _createExtensionRecord(
        extension: MaterialExtension<any>,
        stateOverride?: { value: unknown },
        sourceRecord?: MaterialExtensionRecord
    ): MaterialExtensionRecord | null {
        if (!extension || typeof extension !== 'object') {
            console.warn(`[MaterialExtension] 材质 ${this.name} 收到无效扩展定义`);
            return null;
        }
        if (typeof extension.name !== 'string' || extension.name.trim().length === 0) {
            console.warn(`[MaterialExtension] 材质 ${this.name} 的扩展缺少有效 name`);
            return null;
        }
        const safeName = sourceRecord ? sourceRecord.safeName : sanitizeMaterialExtensionName(extension.name);
        const activeRecords = this._extensionRecords.filter(record => !record.removed);
        for (const existing of activeRecords) {
            if (existing.extension.name === extension.name || existing.safeName === safeName) {
                console.warn(
                    `[MaterialExtension] 材质 ${this.name} 已存在扩展 "${extension.name}"` +
                    (existing.extension.name !== extension.name ? `（名称归一化标识符 "${safeName}" 冲突）` : '') +
                    '，已忽略'
                );
                return null;
            }
        }
        let priority: number;
        if (sourceRecord) {
            priority = sourceRecord.priority;
        } else {
            const rawPriority = extension.priority ?? 0;
            if (!Number.isFinite(rawPriority)) {
                console.warn(`[MaterialExtension] 扩展 "${extension.name}" 的 priority 非法，按 0 处理`);
                priority = 0;
            } else {
                priority = rawPriority;
            }
        }
        const uniformFields = sourceRecord
            ? sourceRecord.uniformFields.slice()
            : Object.keys(extension.uniforms ?? {});
        const textureNames = sourceRecord
            ? sourceRecord.textureNames.slice()
            : Object.keys(extension.textures ?? {});
        for (const existing of activeRecords) {
            for (const field of uniformFields) {
                if (existing.uniformFields.indexOf(field) !== -1) {
                    console.warn(
                        `[MaterialExtension] 扩展 "${extension.name}" 的 uniform 字段 "${field}" ` +
                        `与扩展 "${existing.extension.name}" 冲突，已拒绝`
                    );
                    return null;
                }
            }
            for (const textureName of textureNames) {
                if (existing.textureNames.indexOf(textureName) !== -1) {
                    console.warn(
                        `[MaterialExtension] 扩展 "${extension.name}" 的贴图 "${textureName}" ` +
                        `与扩展 "${existing.extension.name}" 冲突，已拒绝`
                    );
                    return null;
                }
            }
        }

        let vertexHooks: MaterialExtensionHookRecord<MaterialVertexHookName>[];
        let fragmentHooks: MaterialExtensionHookRecord<MaterialFragmentHookName>[];
        let defines: string[];
        if (sourceRecord) {
            vertexHooks = sourceRecord.vertexHooks.slice();
            fragmentHooks = sourceRecord.fragmentHooks.slice();
            defines = sourceRecord.defines.slice();
        } else {
            vertexHooks = [];
            const rawVertex = extension.vertex as Record<string, unknown> | undefined;
            if (rawVertex) {
                for (const key of Object.keys(rawVertex)) {
                    if ((MATERIAL_VERTEX_HOOK_NAMES as readonly string[]).indexOf(key) === -1) {
                        console.warn(`[MaterialExtension] 扩展 "${extension.name}" 声明了未知顶点钩子 "${key}"，已忽略`);
                        continue;
                    }
                    const hookName = key as MaterialVertexHookName;
                    if (MATERIAL_HOOKS[hookName].materials.indexOf(this.extensionMaterialKind) === -1) {
                        console.warn(
                            `[MaterialExtension] 材质 ${this.name}（${this.extensionMaterialKind}）` +
                            `不支持顶点钩子 "${hookName}"，已忽略`
                        );
                        continue;
                    }
                    const body = rawVertex[key];
                    if (typeof body !== 'string' || body.trim().length === 0) {
                        console.warn(`[MaterialExtension] 扩展 "${extension.name}" 的顶点钩子 "${hookName}" 缺少函数体，已忽略`);
                        continue;
                    }
                    vertexHooks.push({ name: hookName, body });
                }
            }
            fragmentHooks = [];
            const rawFragment = extension.fragment as Record<string, unknown> | undefined;
            if (rawFragment) {
                for (const key of Object.keys(rawFragment)) {
                    if ((MATERIAL_FRAGMENT_HOOK_NAMES as readonly string[]).indexOf(key) === -1) {
                        console.warn(`[MaterialExtension] 扩展 "${extension.name}" 声明了未知片元钩子 "${key}"，已忽略`);
                        continue;
                    }
                    const hookName = key as MaterialFragmentHookName;
                    if (MATERIAL_HOOKS[hookName].materials.indexOf(this.extensionMaterialKind) === -1) {
                        console.warn(
                            `[MaterialExtension] 材质 ${this.name}（${this.extensionMaterialKind}）` +
                            `不支持片元钩子 "${hookName}"，已忽略`
                        );
                        continue;
                    }
                    const body = rawFragment[key];
                    if (typeof body !== 'string' || body.trim().length === 0) {
                        console.warn(`[MaterialExtension] 扩展 "${extension.name}" 的片元钩子 "${hookName}" 缺少函数体，已忽略`);
                        continue;
                    }
                    fragmentHooks.push({ name: hookName, body });
                }
            }
            defines = [];
            if (extension.defines) {
                for (const define of extension.defines) {
                    if (typeof define === 'string' && /^[A-Za-z_][A-Za-z0-9_]*$/.test(define)) {
                        defines.push(define);
                    } else {
                        console.warn(`[MaterialExtension] 扩展 "${extension.name}" 的 define "${String(define)}" 非法，已忽略`);
                    }
                }
            }
        }

        const record: MaterialExtensionRecord = {
            extension,
            safeName,
            priority,
            order: this._extensionOrderCounter,
            uniformFields,
            textureNames,
            defines,
            vertexHooks,
            fragmentHooks,
            state: undefined,
            handle: null as unknown as MaterialExtensionHandle<any>,
            removed: false,
        };
        try {
            const candidates = activeRecords.concat([record]).sort(AbstractMeshMaterial._compareExtensionRecords);
            compileMaterialResourceSchema(AbstractMeshMaterial._buildMergedExtensionResourceSchema(candidates));
        } catch (error) {
            console.warn(`[MaterialExtension] 材质 ${this.name} 扩展 "${extension.name}" 资源 schema 非法，已拒绝`, error);
            return null;
        }

        let state: unknown;
        if (stateOverride) {
            state = stateOverride.value;
        } else if (typeof extension.createState === 'function') {
            try {
                state = extension.createState();
            } catch (error) {
                console.warn(`[MaterialExtension] 扩展 "${extension.name}" createState 失败`, error);
                return null;
            }
        }
        record.state = state;
        record.handle = this._createExtensionHandle(record);
        this._extensionOrderCounter = record.order + 1;
        return record;
    }

    private _createExtensionHandle(record: MaterialExtensionRecord): MaterialExtensionHandle<any> {
        const material = this;
        const handle: MaterialExtensionHandle<any> = {
            name: record.extension.name,
            priority: record.priority,
            get state(): unknown {
                return record.state;
            },
            setUniform(name: string, value: MaterialUniformInput): typeof handle {
                material._setExtensionUniform(record, name, value);
                return handle;
            },
            getUniform(name: string): number | number[] {
                return material._getExtensionUniform(record, name);
            },
            setTexture(name: string, texture: Nullable<AbstractTexture>): typeof handle {
                material._setExtensionTexture(record, name, texture);
                return handle;
            },
            getTexture(name: string): Nullable<AbstractTexture> {
                return material._getExtensionTexture(record, name);
            },
            remove(): boolean {
                return material.removeExtension(record.extension.name);
            },
        };
        return handle;
    }

    private _assertExtensionRecordActive(record: MaterialExtensionRecord): void {
        if (record.removed || this._extensionRecords.indexOf(record) === -1) {
            throw new Error(`[MaterialExtension] 扩展 "${record.extension.name}" 已从材质 ${this.name} 移除`);
        }
    }

    private _setExtensionUniform(record: MaterialExtensionRecord, name: string, value: MaterialUniformInput): void {
        this._assertExtensionRecordActive(record);
        if (record.uniformFields.indexOf(name) === -1) {
            throw new Error(`[MaterialExtension] 扩展 "${record.extension.name}" 未声明 uniform 字段 "${name}"`);
        }
        if (!this._extensionUniformWriter) {
            throw new Error(`[MaterialExtension] 材质 ${this.name} 当前没有扩展 uniform 缓冲`);
        }
        this._extensionUniformWriter.set(name, value);
        this._writeExtensionUniformData();
    }

    private _getExtensionUniform(record: MaterialExtensionRecord, name: string): number | number[] {
        this._assertExtensionRecordActive(record);
        if (record.uniformFields.indexOf(name) === -1) {
            throw new Error(`[MaterialExtension] 扩展 "${record.extension.name}" 未声明 uniform 字段 "${name}"`);
        }
        if (!this._extensionUniformWriter) {
            throw new Error(`[MaterialExtension] 材质 ${this.name} 当前没有扩展 uniform 缓冲`);
        }
        return this._extensionUniformWriter.get(name);
    }

    private _setExtensionTexture(record: MaterialExtensionRecord, name: string, texture: Nullable<AbstractTexture>): void {
        this._assertExtensionRecordActive(record);
        if (record.textureNames.indexOf(name) === -1 || !this._extensionCompiledResources?.textureMap.has(name)) {
            throw new Error(`[MaterialExtension] 扩展 "${record.extension.name}" 未声明贴图 "${name}"`);
        }
        const next = texture ?? null;
        if (next !== null && (typeof next !== 'object' || typeof next.getView !== 'function')) {
            throw new Error(`[MaterialExtension] 扩展 "${record.extension.name}" 贴图 "${name}" 的 texture 不是可用的 AbstractTexture`);
        }
        this._extensionTextureValues.set(name, next);
        this.invalidateBindGroup();
    }

    private _getExtensionTexture(record: MaterialExtensionRecord, name: string): Nullable<AbstractTexture> {
        this._assertExtensionRecordActive(record);
        if (record.textureNames.indexOf(name) === -1) {
            throw new Error(`[MaterialExtension] 扩展 "${record.extension.name}" 未声明贴图 "${name}"`);
        }
        return this._extensionTextureValues.get(name) ?? null;
    }

    private _notifyExtensionAttach(record: MaterialExtensionRecord): void {
        const callback = record.extension.onAttach;
        if (!callback) return;
        const context: MaterialExtensionLifecycleContext = { material: this };
        try {
            callback(record.state, context);
        } catch (error) {
            console.warn(`[MaterialExtension] 扩展 "${record.extension.name}" onAttach 失败`, error);
        }
    }

    private _notifyExtensionDetach(record: MaterialExtensionRecord): void {
        const callback = record.extension.onDetach;
        if (!callback) return;
        const context: MaterialExtensionLifecycleContext = { material: this };
        try {
            callback(record.state, context);
        } catch (error) {
            console.warn(`[MaterialExtension] 扩展 "${record.extension.name}" onDetach 失败`, error);
        }
    }

    private _buildExtensionWgslPrelude(
        records: ReadonlyArray<MaterialExtensionRecord>,
        compiled: CompiledMaterialResourceSchema
    ): string {
        const blocks: string[] = [];
        const resourceWgsl = generateMaterialResourceWgsl(compiled, {
            structName: MATERIAL_EXTENSION_UBO_STRUCT_NAME,
            variableName: MATERIAL_EXTENSION_UBO_VARIABLE_NAME,
        });
        if (resourceWgsl) blocks.push(resourceWgsl);

        for (const record of records) {
            const globals = record.extension.globals?.trim();
            if (globals) {
                blocks.push(`// material extension globals: ${record.extension.name}\n${globals}`);
            }
        }
        for (const record of records) {
            for (const hook of record.vertexHooks) {
                const contract = MATERIAL_HOOKS[hook.name];
                const fnName = getMaterialExtensionHookFunctionName(record.safeName, hook.name);
                blocks.push(
                    `fn ${fnName}(${contract.paramName}: ${contract.paramType}) -> ${contract.returnType} {\n` +
                    `${hook.body}\n}`
                );
            }
            for (const hook of record.fragmentHooks) {
                const contract = MATERIAL_HOOKS[hook.name];
                const fnName = getMaterialExtensionHookFunctionName(record.safeName, hook.name);
                blocks.push(
                    `fn ${fnName}(${contract.paramName}: ${contract.paramType}) -> ${contract.returnType} {\n` +
                    `${hook.body}\n}`
                );
            }
        }
        for (const hookName of MATERIAL_HOOK_NAMES) {
            const contract = MATERIAL_HOOKS[hookName];
            const callers: string[] = [];
            for (const record of records) {
                const hasHook = record.vertexHooks.some(hook => hook.name === hookName)
                    || record.fragmentHooks.some(hook => hook.name === hookName);
                if (hasHook) {
                    callers.push(getMaterialExtensionHookFunctionName(record.safeName, hookName));
                }
            }
            if (callers.length === 0) continue;
            const lines = [
                `fn ${contract.functionName}(${contract.paramName}: ${contract.paramType}) -> ${contract.returnType} {`,
                `  var result = ${contract.paramName};`,
                ...callers.map(fnName => `  result = ${fnName}(result);`),
                '  return result;',
                '}',
            ];
            blocks.push(lines.join('\n'));
        }
        return blocks.join('\n\n');
    }

    private _collectExtensionDefinesFrom(records: ReadonlyArray<MaterialExtensionRecord>): string[] {
        const out: string[] = [];
        const push = (define: string): void => {
            if (out.indexOf(define) === -1) out.push(define);
        };
        for (const record of records) {
            for (const define of record.defines) push(define);
        }
        for (const hookName of MATERIAL_HOOK_NAMES) {
            const used = records.some(record =>
                record.vertexHooks.some(hook => hook.name === hookName)
                || record.fragmentHooks.some(hook => hook.name === hookName)
            );
            if (used) push(MATERIAL_HOOKS[hookName].define);
        }
        return out;
    }

    private _rebuildExtensionCaches(): void {
        const sorted = this._extensionRecords
            .filter(record => !record.removed)
            .slice()
            .sort(AbstractMeshMaterial._compareExtensionRecords);
        if (sorted.length === 0) {
            this._releaseExtensionGpuResources();
            this._extensionUniformWriter = null;
            this._extensionCompiledResources = null;
            this._extensionTextureValues.clear();
            this._extensionWgslPrelude = '';
            this._extensionDefines = [];
            this._extensionFeatureSignature = '';
            this.invalidateBindGroupLayout();
            this.invalidateFeatureKey();
            return;
        }
        const compiled = compileMaterialResourceSchema(
            AbstractMeshMaterial._buildMergedExtensionResourceSchema(sorted)
        );

        const oldWriter = this._extensionUniformWriter;
        const oldUniformValues = new Map<string, number | number[]>();
        if (oldWriter) {
            for (const field of oldWriter.layout.fields) {
                oldUniformValues.set(field.name, oldWriter.get(field.name));
            }
        }
        const writer = new MaterialUniformWriter(compiled.uniforms);
        for (const [name, value] of oldUniformValues) {
            if (writer.layout.fieldMap.has(name)) {
                writer.set(name, value as MaterialUniformInput);
            }
        }

        const newTextureValues = new Map<string, AbstractTexture | null>();
        for (const slot of compiled.textures) {
            if (this._extensionTextureValues.has(slot.name)) {
                newTextureValues.set(slot.name, this._extensionTextureValues.get(slot.name) ?? null);
            } else {
                newTextureValues.set(slot.name, slot.texture ?? null);
            }
        }

        const prelude = this._buildExtensionWgslPrelude(sorted, compiled);
        const defines = this._collectExtensionDefinesFrom(sorted);

        this._releaseExtensionGpuResources();
        this._extensionCompiledResources = compiled;
        this._extensionUniformWriter = writer;
        this._extensionTextureValues.clear();
        for (const [name, texture] of newTextureValues) {
            this._extensionTextureValues.set(name, texture);
        }
        this._extensionWgslPrelude = prelude;
        this._extensionDefines = defines;
        const signatureSource = `${this.extensionMaterialKind}|${compiled.signature}|${defines.join(',')}|${prelude}`;
        this._extensionFeatureSignature = `${sorted.length}:${AbstractMeshMaterial._hashText(signatureSource)}`;
        this.invalidateBindGroupLayout();
        this.invalidateFeatureKey();
    }

    private _ensureExtensionUboResource(): GPUBufferResource | null {
        const writer = this._extensionUniformWriter;
        if (!writer || writer.layout.size === 0) return null;
        if (!this._extensionUboRes) {
            this._extensionUboRes = new GPUBufferResource({
                size: writer.layout.size,
                usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
            });
            this._extensionUboRes.write(writer.data, 0);
        }
        return this._extensionUboRes;
    }

    private _writeExtensionUniformData(): void {
        if (this._extensionUboRes && this._extensionUniformWriter) {
            this._extensionUboRes.write(this._extensionUniformWriter.data, 0);
        }
    }

    private _ensureExtensionSamplerResource(slot: MaterialTextureSlotLayout): GPUSamplerResource {
        let resource = this._extensionSamplerRes.get(slot.name);
        if (!resource) {
            if (!slot.samplerDescriptor) {
                throw new Error(`[MaterialExtension] 贴图 "${slot.name}" 缺少采样器描述`);
            }
            resource = createMaterialSamplerResource(slot.samplerDescriptor);
            this._extensionSamplerRes.set(slot.name, resource);
        }
        return resource;
    }

    private _releaseExtensionGpuResources(): void {
        if (this._extensionUboRes) {
            ResourceManager.instance.release(this._extensionUboRes);
            this._extensionUboRes = null;
        }
        for (const resource of this._extensionSamplerRes.values()) {
            ResourceManager.instance.release(resource);
        }
        this._extensionSamplerRes.clear();
    }

    /**
     * 设备丢失恢复：基础材质资源重建后，重新创建扩展 UBO 并回放当前扩展 uniform 数据。
     */
    public recreate(): void {
        super.recreate();
        if (this._extensionUboRes) {
            this._extensionUboRes.recreate();
            this._writeExtensionUniformData();
        }
    }

    /** 销毁：先通知剩余扩展 detach 并释放扩展 UBO / 采样器资源与扩展记录，再调用基类销毁。 */
    public destroy(): void {
        for (const record of this._extensionRecords) {
            if (record.removed) continue;
            record.removed = true;
            this._notifyExtensionDetach(record);
        }
        this._releaseExtensionGpuResources();
        this._extensionRecords.length = 0;
        this._extensionUniformWriter = null;
        this._extensionCompiledResources = null;
        this._extensionTextureValues.clear();
        this._extensionWgslPrelude = '';
        this._extensionDefines = [];
        this._extensionFeatureSignature = '';
        super.destroy();
    }

    /**
     * 追加网格专属管线特征（实例色 alpha、裁剪开关、顶点色开关、alphaTest / transparent、扩展签名）。
     * 子类覆盖时应先调用 `super.computeFeatureKey()`，再追加自己的管线相关因素。
     */
    protected computeFeatureKey(): string {
        const clip = `${this.hasWorldClipPlanes ? 1 : 0}${this.hasLocalClipPlanes ? 1 : 0}`;
        const base = `${super.computeFeatureKey()}:ica:${this._instanceColorAlpha ? 1 : 0}` +
            `:clip:${clip}` +
            `:vc:${this._vertexColors ? 1 : 0}` +
            `:vca:${this._vertexColorAlpha ? 1 : 0}` +
            `:at:${this._alphaTest > 0 ? 1 : 0}` +
            `:ta:${this._transparent ? 1 : 0}`;
        if (this._extensionRecords.length === 0 || !this._extensionFeatureSignature) return base;
        return `${base}:ext:${this._extensionFeatureSignature}`;
    }

}