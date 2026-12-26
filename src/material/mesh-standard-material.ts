import { AbstractMeshMaterial, AbstractMeshMaterialConfig } from "./abstract-mesh-material";
import { Nullable } from '../util/nullable';
import { ShaderManager } from '../shader/shader-manager';
import { ResourceManager } from "../core/resource/resource-manager";
import { GPUBufferResource } from "../core/resource/gpu-buffer-resource";
import { DefaultValue } from '../default-value';
import { MATERIAL_BINDING_SLOT, MATERIAL_BIND_RESOURCE_KIND, UNIFORM_BUFFER_SIZE } from '../constant';
import { resolveMaterialTextureSampler } from './material-layout';
import {
    MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET,
    MATERIAL_UBO_NORMAL_SCALE_FLOAT_OFFSET,
    MATERIAL_UBO_OCCLUSION_STRENGTH_FLOAT_OFFSET,
    MATERIAL_UBO_RESERVED_FLOAT_OFFSET,
} from './clip-plane';
import { RenderableGeometry } from '../geometry/renderable-geometry';
import { AbstractTexture } from "../texture/abstract-texture";
import { Color3 } from '../math/color3';
import * as Algebra from '../math/algebra';
import type { MaterialShaderContext } from './material-shader-context';
import { COLOR_SPACE } from '../color/color-space';
import type { MaterialHookMaterialKind } from './material-hooks';
import {
    TEXTURE_UV_SET,
    cloneTextureUvTransform,
    normalizeTextureUvSet,
    resolveMaterialTextureUvTransform,
    writeTextureUvSetMask,
    writeTextureUvTransforms,
} from './texture-transform';
import type { TextureUvSet, TextureUvTransform } from './texture-transform';

/**
 * 标准 PBR 材质配置（金属度-粗糙度 + 可选 IBL）。
 * @group 材质
 */
export interface MeshStandardMaterialConfig extends AbstractMeshMaterialConfig {
    albedoTexture: Nullable<AbstractTexture>;
    normalTexture: Nullable<AbstractTexture>;
    metallicRoughnessTexture: Nullable<AbstractTexture>;
    aoTexture: Nullable<AbstractTexture>;
    metallic: number;
    roughness: number;
    /**
     * 立方体反射纹理（借用，不归材质所有）。
     *
     * @remarks
     * 可传入静态环境 cube，也可直接传入动态探针的 `ReflectionProbeComponent.reflectionTexture`；
     * 材质只读取 `getView()` / `sampler` / `mipLevelCount`，不负责销毁。若使用动态探针纹理，
     * 请在材质销毁时使用默认 `destroy(false)`（或先清空引用），不要把它当作独占贴图销毁。
     * 当纹理重建（`revision` 变化，如探针分辨率调整）或 `mipLevelCount` 变化时，
     * 材质会在下一次绑定访问时自动重建 BindGroup 并同步 mip 数。
     * 开启 `useEnvironment` 后旧单采样反射通道停用（`HAS_MATERIAL_REFLECTION` 不生成）。
     */
    reflectionTexture: Nullable<AbstractTexture>;
    /**
     * 反射通道强度（默认 `1`），写入材质 UBO 并与反射采样结果相乘。
     * 仅在未开启 `useEnvironment` 时作用于 `reflectionTexture` 单采样反射路径。
     */
    reflectionIntensity: number;
    lightmapTexture?: Nullable<AbstractTexture>;
    /** albedo 贴图 UV 变换 override；省略时回退纹理自身默认值。 */
    albedoUvTransform?: TextureUvTransform | null;
    /** normal 贴图 UV 变换 override；省略时回退纹理自身默认值。 */
    normalUvTransform?: TextureUvTransform | null;
    /** metallicRoughness 贴图 UV 变换 override；省略时回退纹理自身默认值。 */
    metallicRoughnessUvTransform?: TextureUvTransform | null;
    /** AO 贴图 UV 变换 override；省略时回退纹理自身默认值。 */
    aoUvTransform?: TextureUvTransform | null;
    /** lightmap 贴图 UV 变换 override；省略时回退纹理自身默认值。 */
    lightmapUvTransform?: TextureUvTransform | null;
    /** albedo 贴图使用的 UV 集；默认 UV0。 */
    albedoUvSet?: TextureUvSet;
    /** normal 贴图使用的 UV 集；默认 UV0。 */
    normalUvSet?: TextureUvSet;
    /** metallicRoughness 贴图使用的 UV 集；默认 UV0。 */
    metallicRoughnessUvSet?: TextureUvSet;
    /** AO 贴图使用的 UV 集；默认 UV0。 */
    aoUvSet?: TextureUvSet;
    /** lightmap 贴图使用的 UV 集；默认 UV1（几何体无 uv2 时 shader 回退 UV0）。 */
    lightmapUvSet?: TextureUvSet;
    /** lightmap 强度（默认 1），写在材质 UBO 的预留区首 float */
    lightmapIntensity?: number;
    /** lightmap 输入空间；默认 SRGB（烘焙产物通常是 sRGB） */
    lightmapColorSpace?: COLOR_SPACE;
    /**
     *
     * 与 `reflectionIntensity` 分开：后者只作用于**旧的单采样反射路径**
     * （`reflectionTexture` + `HAS_MATERIAL_REFLECTION`）。
     */
    envMapIntensity?: number;
    /**
     * 需要 `scene.config.environment` 同时存在，否则贡献为 0。
     *
     * 开启后：镜面走 split-sum（预过滤 cube × BRDF LUT），漫反射走 SH9，
     * 且 AO 只乘间接光；`reflectionIntensity` 作为环境强度。
     */
    useEnvironment?: boolean;
    /**
     * alpha 测试阈值（默认 `0` 表示关闭）；`finalAlpha < alphaTest` 的片元会被丢弃，范围 `[0, 1]`。
     * 开启后 albedo 贴图 alpha 会参与最终 alpha 计算。
     */
    alphaTest?: number;
    /**
     * 法线贴图 XY 缩放（默认 `1`）；仅在存在 `normalTexture` 且几何体携带切线时生效。
     * 非有限值回退为 `1`。
     */
    normalScale?: number;
    /**
     * AO 贴图强度（默认 `1`，范围 `[0, 1]`）；`ao = mix(1, aoSample, occlusionStrength)`。
     * 非有限值回退为 `1`。
     */
    occlusionStrength?: number;
    /** emissive 贴图；颜色贴图按 `colorSpace` 决定是否做 sRGB 解码。 */
    emissiveTexture?: Nullable<AbstractTexture>;
    /** emissive 线性颜色（默认 `(0, 0, 0)`）；不经过 `albedoColorSpace` 转换。 */
    emissiveColor?: Color3;
    /** emissive 强度（默认 `1`，非负）；与 `emissiveColor` / 贴图相乘；非有限值回退为 `1`。 */
    emissiveIntensity?: number;
    /** emissive 贴图 UV 变换 override；省略时回退纹理自身默认值。 */
    emissiveUvTransform?: TextureUvTransform | null;
    /** emissive 贴图使用的 UV 集；默认 UV0。 */
    emissiveUvSet?: TextureUvSet;
}

/**
 * 标准 PBR 材质（metalness-roughness）。
 *
 * @remarks
 * 支持法线 / AO / 金属粗糙度 / emissive 等贴图（含 `normalScale` / `occlusionStrength` /
 * `emissiveColor` / `emissiveIntensity` / `alphaTest`）；开启 `useEnvironment` 后走 IBL：
 * 镜面用 split-sum（预过滤 cube × BRDF LUT），漫反射用 SH9（需 `scene.config.environment`）。
 *
 * **反射纹理接入**：`reflectionTexture` 可借用 `ReflectionProbeComponent.reflectionTexture`
 * 实现动态立方体反射；材质不拥有该纹理，探针分辨率变化导致纹理重建时，材质在下次读取
 * `bindGroup` 时自动刷新反射视图绑定并同步 mip 层数。`useEnvironment = true` 时 IBL 优先，
 * 旧的单采样反射通道（`HAS_MATERIAL_REFLECTION`）被禁用，两者不会叠加。
 *
 * @example
 * ```ts
 * const probe = new ReflectionProbeComponent({ resolution: 128 });
 * probeEntity.addComponent(probe);
 * scene.add(probeEntity);
 * const material = new MeshStandardMaterial({
 *     roughness: 0.2,
 *     reflectionTexture: probe.ensureTarget(engine.renderer.hdrSupported).texture,
 *     reflectionIntensity: 1,
 * });
 * ```
 * 动态场景变化后调用 `probe.requestUpdate()` 即可在下一次渲染刷新反射内容。
 *
 * 支持全部 `MaterialExtension` 钩子：`vertexPosition`、`vertexNormal`、`vertexWorldPosition`、
 * `fragmentAlbedo`、`fragmentNormal`、`fragmentSurface`、`fragmentAfterLit`、`fragmentBeforeOutput`。
 * 使用 group 3 binding 0（材质 UBO）、1（扩展默认采样器）、2..7（albedo / normal / metallicRoughness /
 * ao / reflection cube / lightmap 贴图）、17..22（对应贴图采样器）、23/24（emissive 贴图 / 采样器），扩展槽位见
 * `MATERIAL_BIND_GROUP_INDEX`。扩展契约见 `AbstractMeshMaterial`。
 * @group 材质
 */
export class MeshStandardMaterial extends AbstractMeshMaterial {
    protected readonly MATERIAL_PARAMS_OFFSET = 0;

    protected override get extensionMaterialKind(): MaterialHookMaterialKind {
        return 'standard';
    }

    private _albedoTexture: Nullable<AbstractTexture> = null;
    private _normalTexture: Nullable<AbstractTexture> = null;
    private _metallicRoughnessTexture: Nullable<AbstractTexture> = null;
    private _aoTexture: Nullable<AbstractTexture> = null;
    private _reflectionTexture: Nullable<AbstractTexture> = null;
    private _lightmapTexture: Nullable<AbstractTexture> = null;
    private _emissiveTexture: Nullable<AbstractTexture> = null;
    private _emissiveColor: Color3 = new Color3(0, 0, 0);
    private _emissiveIntensity = 1;
    private _albedoUvTransform: TextureUvTransform | null = null;
    private _normalUvTransform: TextureUvTransform | null = null;
    private _metallicRoughnessUvTransform: TextureUvTransform | null = null;
    private _aoUvTransform: TextureUvTransform | null = null;
    private _lightmapUvTransform: TextureUvTransform | null = null;
    private _emissiveUvTransform: TextureUvTransform | null = null;
    private _albedoUvSet: TextureUvSet = TEXTURE_UV_SET.UV0;
    private _normalUvSet: TextureUvSet = TEXTURE_UV_SET.UV0;
    private _metallicRoughnessUvSet: TextureUvSet = TEXTURE_UV_SET.UV0;
    private _aoUvSet: TextureUvSet = TEXTURE_UV_SET.UV0;
    private _lightmapUvSet: TextureUvSet = TEXTURE_UV_SET.UV1;
    private _emissiveUvSet: TextureUvSet = TEXTURE_UV_SET.UV0;
    private _lightmapIntensity = 1;
    private _lightmapColorSpace: COLOR_SPACE = COLOR_SPACE.SRGB;
    private _envMapIntensity = 1;
    private _normalScale = 1;
    private _occlusionStrength = 1;

    private _metallic: number;
    private _roughness: number;
    private _reflectionIntensity: number;
    /** IBL 开关（默认 false） */
    private _useEnvironment = false;
    /** 反射纹理同步状态：用于感知动态探针纹理重建 / mip 层数变化 */
    private _reflectionSyncTexture: Nullable<AbstractTexture> = null;
    private _reflectionSyncRevision = -1;
    private _reflectionSyncMipLevelCount = -1;
    private _reflectionSyncInitialized = false;

    public static readonly BINDING_TEXTURE_NORMAL = 3;
    public static readonly BINDING_TEXTURE_NORMAL_KEY = 'bindingMaterialTextureNormal';
    public static readonly BINDING_TEXTURE_METALLIC_ROUGHNESS = 4;
    public static readonly BINDING_TEXTURE_METALLIC_ROUGHNESS_KEY = 'bindingMaterialTextureMetallicRoughness';
    public static readonly BINDING_TEXTURE_AO = 5;
    public static readonly BINDING_TEXTURE_AO_KEY = 'bindingMaterialTextureAO';
    public static readonly BINDING_TEXTURE_REFLECTION = 6;
    public static readonly BINDING_TEXTURE_REFLECTION_KEY = 'bindingMaterialTextureReflection';

    public static readonly BINDING_TEXTURE_LIGHTMAP = 7;
    public static readonly BINDING_TEXTURE_LIGHTMAP_KEY = 'bindingMaterialTextureLightmap';

    public static readonly BINDING_TEXTURE_EMISSIVE = MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_EMISSIVE;
    public static readonly BINDING_TEXTURE_EMISSIVE_KEY = 'bindingMaterialTextureEmissive';

    public static readonly BINDING_SAMPLER_NORMAL = MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 1;
    public static readonly BINDING_SAMPLER_METALLIC_ROUGHNESS = MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 2;
    public static readonly BINDING_SAMPLER_AO = MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 3;
    public static readonly BINDING_SAMPLER_REFLECTION = MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 4;
    public static readonly BINDING_SAMPLER_LIGHTMAP = MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 5;
    public static readonly BINDING_SAMPLER_EMISSIVE = MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_EMISSIVE;

    constructor(config: Partial<MeshStandardMaterialConfig> = {}) {
        super(config);
        this._albedoTexture = config.albedoTexture ?? null;
        this._normalTexture = config.normalTexture ?? null;
        this._metallicRoughnessTexture = config.metallicRoughnessTexture ?? null;
        this._aoTexture = config.aoTexture ?? null;
        this._reflectionTexture = config.reflectionTexture ?? null;
        this._albedoUvTransform = cloneTextureUvTransform(config.albedoUvTransform);
        this._normalUvTransform = cloneTextureUvTransform(config.normalUvTransform);
        this._metallicRoughnessUvTransform = cloneTextureUvTransform(config.metallicRoughnessUvTransform);
        this._aoUvTransform = cloneTextureUvTransform(config.aoUvTransform);
        this._lightmapUvTransform = cloneTextureUvTransform(config.lightmapUvTransform);
        this._albedoUvSet = normalizeTextureUvSet(config.albedoUvSet);
        this._normalUvSet = normalizeTextureUvSet(config.normalUvSet);
        this._metallicRoughnessUvSet = normalizeTextureUvSet(config.metallicRoughnessUvSet);
        this._aoUvSet = normalizeTextureUvSet(config.aoUvSet);
        this._lightmapUvSet = normalizeTextureUvSet(config.lightmapUvSet ?? TEXTURE_UV_SET.UV1);
        this._emissiveUvSet = normalizeTextureUvSet(config.emissiveUvSet);

        this._metallic = config.metallic ?? 0.0;
        this._roughness = config.roughness ?? 0.7;
        this._reflectionIntensity = config.reflectionIntensity ?? 1;
        this._lightmapTexture = config.lightmapTexture ?? null;
        this._emissiveTexture = config.emissiveTexture ?? null;
        this._emissiveColor = config.emissiveColor
            ? new Color3(config.emissiveColor.r, config.emissiveColor.g, config.emissiveColor.b)
            : new Color3(0, 0, 0);
        this._emissiveIntensity = MeshStandardMaterial.normalizeEmissiveIntensity(config.emissiveIntensity ?? 1);
        this._emissiveUvTransform = cloneTextureUvTransform(config.emissiveUvTransform);
        this._lightmapIntensity = config.lightmapIntensity ?? 1;
        this._lightmapColorSpace = config.lightmapColorSpace ?? COLOR_SPACE.SRGB;
        this._envMapIntensity = config.envMapIntensity ?? 1;
        this._useEnvironment = config.useEnvironment === true;
        this._alphaTest = this.normalizeAlphaTest(config.alphaTest);
        this._normalScale = MeshStandardMaterial.normalizeNormalScale(config.normalScale);
        this._occlusionStrength = MeshStandardMaterial.normalizeOcclusionStrength(config.occlusionStrength);
    }

    private static normalizeNormalScale(value: number | undefined): number {
        return typeof value === 'number' && Number.isFinite(value) ? value : 1;
    }

    private static normalizeOcclusionStrength(value: number | undefined): number {
        if (typeof value !== 'number' || !Number.isFinite(value)) return 1;
        return Math.max(0, Math.min(1, value));
    }

    private static normalizeEmissiveIntensity(value: number | undefined): number {
        if (typeof value !== 'number' || !Number.isFinite(value)) return 1;
        return Math.max(0, value);
    }

    /** 法线贴图 XY 缩放（默认 `1`）；只写 uniform，不重建管线或 BindGroup。 */
    public get normalScale(): number { return this._normalScale; }

    public set normalScale(v: number) {
        const next = MeshStandardMaterial.normalizeNormalScale(v);
        if (this._normalScale === next) return;
        this._normalScale = next;
        this.queueUpdateParams();
    }

    /** AO 贴图强度（默认 `1`，范围 `[0, 1]`）；只写 uniform，不重建管线或 BindGroup。 */
    public get occlusionStrength(): number { return this._occlusionStrength; }

    public set occlusionStrength(v: number) {
        const next = MeshStandardMaterial.normalizeOcclusionStrength(v);
        if (this._occlusionStrength === next) return;
        this._occlusionStrength = next;
        this.queueUpdateParams();
    }

    /** emissive 贴图；切换会失效 BindGroup 与 featureKey。 */
    public get emissiveTexture(): Nullable<AbstractTexture> { return this._emissiveTexture; }

    public set emissiveTexture(v: Nullable<AbstractTexture>) {
        if (this._emissiveTexture === v) return;
        this._emissiveTexture = v;
        this._onBindingsChanged();
    }

    /** emissive 线性颜色（默认 `(0, 0, 0)`）；只写 uniform，不重建管线或 BindGroup。 */
    public get emissiveColor(): Color3 { return this._emissiveColor; }

    public set emissiveColor(color: Color3) {
        Algebra.Copy(color, this._emissiveColor);
        this.queueUpdateParams();
    }

    /** emissive 强度（默认 `1`，非负）；只写 uniform，不重建管线或 BindGroup。 */
    public get emissiveIntensity(): number { return this._emissiveIntensity; }

    public set emissiveIntensity(v: number) {
        const next = MeshStandardMaterial.normalizeEmissiveIntensity(v);
        if (this._emissiveIntensity === next) return;
        this._emissiveIntensity = next;
        this.queueUpdateParams();
    }

    /** emissive 贴图 UV 变换 override；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get emissiveUvTransform(): TextureUvTransform | null { return this._emissiveUvTransform; }

    public set emissiveUvTransform(v: TextureUvTransform | null | undefined) {
        this._emissiveUvTransform = cloneTextureUvTransform(v);
        this.queueUpdateParams();
    }

    /** alpha 测试阈值（`0` 关闭，范围 `[0, 1]`）；`> 0` 时丢弃 `finalAlpha < alphaTest` 的片元。 */
    public get alphaTest(): number { return this._alphaTest; }

    public set alphaTest(value: number) { this.setAlphaTestValue(value); }

    /**
     * 贴图有无会改变 fragment shader 的 define（HAS_*_MAP），
     * 因此必须进入管线特征签名；颜色/粗糙度等只写 uniform，不进入。
     */
    protected computeFeatureKey(): string {
        return [
            super.computeFeatureKey(),
            this._albedoTexture?.colorSpace ?? '-',
            this._normalTexture ? 'nm' : '-',
            this._metallicRoughnessTexture ? 'mr' : '-',
            this._aoTexture ? 'ao' : '-',
            this._reflectionTexture ? 'rf' : '-',
            this._useEnvironment ? 'env' : '-',
            this._lightmapTexture ? `lm:${this._lightmapColorSpace}` : '-',
            this._emissiveTexture ? `em:${this._emissiveTexture.colorSpace}` : '-',
        ].join(':');
    }

    private _onBindingsChanged(): void {
        this.queueUpdateParams();
        this.invalidateBindGroup();
        this.invalidateFeatureKey();
    }

    public get albedoTexture(): Nullable<AbstractTexture> { return this._albedoTexture; }
    public set albedoTexture(v: Nullable<AbstractTexture>) {
        if (this._albedoTexture === v) return;
        this._albedoTexture = v;
        this._onBindingsChanged();
    }

    public get normalTexture(): Nullable<AbstractTexture> { return this._normalTexture; }
    public set normalTexture(v: Nullable<AbstractTexture>) {
        if (this._normalTexture === v) return;
        this._normalTexture = v;
        this._onBindingsChanged();
    }

    public get metallicRoughnessTexture(): Nullable<AbstractTexture> { return this._metallicRoughnessTexture; }
    public set metallicRoughnessTexture(v: Nullable<AbstractTexture>) {
        if (this._metallicRoughnessTexture === v) return;
        this._metallicRoughnessTexture = v;
        this._onBindingsChanged();
    }

    public get aoTexture(): Nullable<AbstractTexture> { return this._aoTexture; }
    public set aoTexture(v: Nullable<AbstractTexture>) {
        if (this._aoTexture === v) return;
        this._aoTexture = v;
        this._onBindingsChanged();
    }

    /**
     * 立方体反射纹理（借用）。
     *
     * @remarks
     * 修改会失效 `featureKey`（切换 `HAS_MATERIAL_REFLECTION`）并重建 BindGroup。
     * 传入 `ReflectionProbeComponent.reflectionTexture` 时，探针纹理重建 / mip 层数变化会在
     * 下一次访问 {@link bindGroup} 时自动同步；材质不销毁外部纹理。
     */
    public get reflectionTexture(): Nullable<AbstractTexture> { return this._reflectionTexture; }
    public set reflectionTexture(v: Nullable<AbstractTexture>) {
        if (this._reflectionTexture === v) return;
        this._reflectionTexture = v;
        this._reflectionSyncInitialized = false;
        this._onBindingsChanged();
    }

    public get metallic(): number { return this._metallic; }
    public set metallic(v: number) { this._metallic = Math.max(0, Math.min(1, v)); this.queueUpdateParams(); }

    public get roughness(): number { return this._roughness; }
    public set roughness(v: number) { this._roughness = Math.max(0.04, Math.min(1, v)); this.queueUpdateParams(); }

    /** 反射通道强度；仅写 UBO，不重建管线或 BindGroup。 */
    public get reflectionIntensity(): number { return this._reflectionIntensity; }
    public set reflectionIntensity(v: number) { this._reflectionIntensity = v; this.queueUpdateParams(); }

    public get lightmapTexture(): Nullable<AbstractTexture> { return this._lightmapTexture; }
    public set lightmapTexture(v: Nullable<AbstractTexture>) {
        if (this._lightmapTexture === v) return;
        this._lightmapTexture = v;
        this._onBindingsChanged();
    }

    /** albedo 贴图 UV 变换 override；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get albedoUvTransform(): TextureUvTransform | null { return this._albedoUvTransform; }
    public set albedoUvTransform(v: TextureUvTransform | null | undefined) {
        this._albedoUvTransform = cloneTextureUvTransform(v);
        this.queueUpdateParams();
    }

    /** normal 贴图 UV 变换 override；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get normalUvTransform(): TextureUvTransform | null { return this._normalUvTransform; }
    public set normalUvTransform(v: TextureUvTransform | null | undefined) {
        this._normalUvTransform = cloneTextureUvTransform(v);
        this.queueUpdateParams();
    }

    /** metallicRoughness 贴图 UV 变换 override；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get metallicRoughnessUvTransform(): TextureUvTransform | null { return this._metallicRoughnessUvTransform; }
    public set metallicRoughnessUvTransform(v: TextureUvTransform | null | undefined) {
        this._metallicRoughnessUvTransform = cloneTextureUvTransform(v);
        this.queueUpdateParams();
    }

    /** AO 贴图 UV 变换 override；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get aoUvTransform(): TextureUvTransform | null { return this._aoUvTransform; }
    public set aoUvTransform(v: TextureUvTransform | null | undefined) {
        this._aoUvTransform = cloneTextureUvTransform(v);
        this.queueUpdateParams();
    }

    /** lightmap 贴图 UV 变换 override；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get lightmapUvTransform(): TextureUvTransform | null { return this._lightmapUvTransform; }
    public set lightmapUvTransform(v: TextureUvTransform | null | undefined) {
        this._lightmapUvTransform = cloneTextureUvTransform(v);
        this.queueUpdateParams();
    }

    /** albedo 贴图使用的 UV 集；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get albedoUvSet(): TextureUvSet { return this._albedoUvSet; }
    public set albedoUvSet(v: TextureUvSet) {
        const next = normalizeTextureUvSet(v);
        if (this._albedoUvSet === next) return;
        this._albedoUvSet = next;
        this.queueUpdateParams();
    }

    /** normal 贴图使用的 UV 集；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get normalUvSet(): TextureUvSet { return this._normalUvSet; }
    public set normalUvSet(v: TextureUvSet) {
        const next = normalizeTextureUvSet(v);
        if (this._normalUvSet === next) return;
        this._normalUvSet = next;
        this.queueUpdateParams();
    }

    /** metallicRoughness 贴图使用的 UV 集；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get metallicRoughnessUvSet(): TextureUvSet { return this._metallicRoughnessUvSet; }
    public set metallicRoughnessUvSet(v: TextureUvSet) {
        const next = normalizeTextureUvSet(v);
        if (this._metallicRoughnessUvSet === next) return;
        this._metallicRoughnessUvSet = next;
        this.queueUpdateParams();
    }

    /** AO 贴图使用的 UV 集；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get aoUvSet(): TextureUvSet { return this._aoUvSet; }
    public set aoUvSet(v: TextureUvSet) {
        const next = normalizeTextureUvSet(v);
        if (this._aoUvSet === next) return;
        this._aoUvSet = next;
        this.queueUpdateParams();
    }

    /** lightmap 贴图使用的 UV 集（默认 UV1）；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get lightmapUvSet(): TextureUvSet { return this._lightmapUvSet; }
    public set lightmapUvSet(v: TextureUvSet) {
        const next = normalizeTextureUvSet(v);
        if (this._lightmapUvSet === next) return;
        this._lightmapUvSet = next;
        this.queueUpdateParams();
    }

    /** emissive 贴图使用的 UV 集；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get emissiveUvSet(): TextureUvSet { return this._emissiveUvSet; }
    public set emissiveUvSet(v: TextureUvSet) {
        const next = normalizeTextureUvSet(v);
        if (this._emissiveUvSet === next) return;
        this._emissiveUvSet = next;
        this.queueUpdateParams();
    }

    public get lightmapIntensity(): number { return this._lightmapIntensity; }
    public set lightmapIntensity(v: number) { this._lightmapIntensity = v; this.queueUpdateParams(); }

    /** IBL 环境强度（只影响 `USE_IBL` 分支）。 */
    public get envMapIntensity(): number { return this._envMapIntensity; }
    public set envMapIntensity(v: number) { this._envMapIntensity = v; this.queueUpdateParams(); }

    public get lightmapColorSpace(): COLOR_SPACE { return this._lightmapColorSpace; }
    public set lightmapColorSpace(v: COLOR_SPACE) {
        if (this._lightmapColorSpace === v) return;
        this._lightmapColorSpace = v;
        this.invalidateFeatureKey();
        this.invalidateBindGroup();
    }

    /** IBL 开关：改变会切换 shader define（`USE_IBL`），因此要失效管线特征签名。 */
    public get useEnvironment(): boolean { return this._useEnvironment; }
    public set useEnvironment(v: boolean) {
        if (this._useEnvironment === v) return;
        this._useEnvironment = v;
        this.invalidateFeatureKey();
        this.invalidateBindGroup();
    }

    private _collectDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        const defines: string[] = [];
        if (geometry.hasTangents) defines.push('USE_TANGENT');
        if (geometry.isSkinned) defines.push('USE_SKINNING');
        if (geometry.isInstanced) {
            defines.push('USE_INSTANCING');
            if (geometry.hasInstanceColor) defines.push('USE_INSTANCE_COLOR');
        }
        if (geometry.hasInstanceColor && this.instanceColorAlpha) defines.push('USE_INSTANCE_COLOR_ALPHA');
        if (this.fogEnabled) defines.push('USE_FOG');
        this.collectClipDefines(defines);
        this.collectAlphaTestDefines(defines);
        if (this._normalTexture) defines.push('HAS_NORMAL_MAP');
        if (this._metallicRoughnessTexture) defines.push('HAS_METALROUGH_MAP');
        if (this._aoTexture) defines.push('HAS_AO_MAP');
        // IBL 开启时不再启用旧的单采样反射路径（否则会叠加两份镜面反射）。
        // 注意：互斥关系在 TS 侧决定，避免把材质特性组合逻辑散落到 shader 条件分支中。
        if (this._reflectionTexture && !this._useEnvironment) defines.push('HAS_MATERIAL_REFLECTION');
        if (this._useEnvironment) defines.push('USE_IBL');
        if (geometry.hasUv2 === true) defines.push('USE_UV2');
        if (this._lightmapTexture) {
            defines.push('HAS_LIGHTMAP');
            if (this._lightmapColorSpace === COLOR_SPACE.SRGB) defines.push('DECODE_LIGHTMAP_SRGB');
        }
        if (this._emissiveTexture) {
            defines.push('HAS_EMISSIVE_MAP');
            if (this._emissiveTexture.colorSpace === COLOR_SPACE.SRGB) defines.push('DECODE_EMISSIVE_SRGB');
        }
        this.collectVertexColorDefines(defines, geometry);
        this.collectAlbedoSrgbDefines(defines, context, this._albedoTexture?.colorSpace ?? null);
        this.collectInstanceColorSrgbDefines(defines, context, geometry.hasInstanceColor, geometry.instanceColorSpace);
        this.collectOutputDefines(defines, context);
        this.collectExtensionDefines(defines);
        return defines;
    }

    public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        return this._collectDefines(geometry, context);
    }

    public getShaderCode(geometry: RenderableGeometry, context?: MaterialShaderContext): string {
        this._shaderPublic.set(MeshStandardMaterial.BINDING_TEXTURE_NORMAL_KEY, MeshStandardMaterial.BINDING_TEXTURE_NORMAL);
        this._shaderPublic.set(MeshStandardMaterial.BINDING_TEXTURE_METALLIC_ROUGHNESS_KEY, MeshStandardMaterial.BINDING_TEXTURE_METALLIC_ROUGHNESS);
        this._shaderPublic.set(MeshStandardMaterial.BINDING_TEXTURE_AO_KEY, MeshStandardMaterial.BINDING_TEXTURE_AO);
        this._shaderPublic.set(MeshStandardMaterial.BINDING_TEXTURE_REFLECTION_KEY, MeshStandardMaterial.BINDING_TEXTURE_REFLECTION);
        this._shaderPublic.set(MeshStandardMaterial.BINDING_TEXTURE_LIGHTMAP_KEY, MeshStandardMaterial.BINDING_TEXTURE_LIGHTMAP);
        this._shaderPublic.set(MeshStandardMaterial.BINDING_TEXTURE_EMISSIVE_KEY, MeshStandardMaterial.BINDING_TEXTURE_EMISSIVE);

        const defines = this._collectDefines(geometry, context);
        this.prepareMaterialExtensionWgsl();
        return ShaderManager.get(['standard/vertex', 'standard/fragment'], defines, this._shaderPublic);
    }

    protected initUniformBuffer(): void {
        if (this._uniformBufferRes) ResourceManager.instance.release(this._uniformBufferRes);
        this._uniformBufferRes = new GPUBufferResource({
            size: UNIFORM_BUFFER_SIZE,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        this.updateMaterialParamsInternal();
    }

    protected updateMaterialParamsInternal(): void {
        if (!this._uniformBufferRes) return;
        const data = this._materialUboData;
        data.fill(0);
        data[0] = this._albedoColor.r;
        data[1] = this._albedoColor.g;
        data[2] = this._albedoColor.b;
        data[3] = this._opacity;
        this.writeAlphaTestUniformData();
        data[4] = this._metallic;
        data[5] = this._roughness;
        data[6] = Math.max(1, this._reflectionTexture?.mipLevelCount ?? 1);
        data[7] = this._reflectionIntensity;
        data[MATERIAL_UBO_RESERVED_FLOAT_OFFSET] = this._lightmapIntensity;
        data[MATERIAL_UBO_RESERVED_FLOAT_OFFSET + 1] = this._envMapIntensity;
        data[MATERIAL_UBO_NORMAL_SCALE_FLOAT_OFFSET] = this._normalScale;
        data[MATERIAL_UBO_OCCLUSION_STRENGTH_FLOAT_OFFSET] = this._occlusionStrength;
        data[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET] = this._emissiveColor.r;
        data[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 1] = this._emissiveColor.g;
        data[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 2] = this._emissiveColor.b;
        data[MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET + 3] = this._emissiveIntensity;
        this.writeClipPlaneUniformData();
        writeTextureUvTransforms(data, [
            resolveMaterialTextureUvTransform(this._albedoUvTransform, this._albedoTexture),
            resolveMaterialTextureUvTransform(this._normalUvTransform, this._normalTexture),
            resolveMaterialTextureUvTransform(this._metallicRoughnessUvTransform, this._metallicRoughnessTexture),
            resolveMaterialTextureUvTransform(this._aoUvTransform, this._aoTexture),
            resolveMaterialTextureUvTransform(this._lightmapUvTransform, this._lightmapTexture),
            resolveMaterialTextureUvTransform(this._emissiveUvTransform, this._emissiveTexture),
        ]);
        writeTextureUvSetMask(data, {
            albedo: this._albedoUvSet,
            normal: this._normalUvSet,
            metallicRoughness: this._metallicRoughnessUvSet,
            ao: this._aoUvSet,
            lightmap: this._lightmapUvSet,
            emissive: this._emissiveUvSet,
        });
        this.writeMaterialUbo();
    }

    protected setBindGroupEntries(): void {
        this.addBindGroupEntryAt(
            MATERIAL_BINDING_SLOT.MATERIAL_UBO,
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            GPUShaderStage.FRAGMENT,
            { buffer: this._uniformBufferRes!.buffer!, offset: 0, size: UNIFORM_BUFFER_SIZE }
        );
        this.addBindGroupEntryAt(
            MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            DefaultValue.sampler
        );
        this.addBindGroupEntryAt(
            AbstractMeshMaterial.BINDING_TEXTURE_ALBEDO,
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._albedoTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_TEXTURE_NORMAL,
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._normalTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_TEXTURE_METALLIC_ROUGHNESS,
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._metallicRoughnessTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_TEXTURE_AO,
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._aoTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_TEXTURE_REFLECTION,
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE,
            GPUShaderStage.FRAGMENT,
            this._reflectionTexture?.getView() ?? DefaultValue.emptyCubeTexture.getView()!
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_TEXTURE_LIGHTMAP,
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._lightmapTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_TEXTURE_EMISSIVE,
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._emissiveTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntryAt(
            AbstractMeshMaterial.BINDING_SAMPLER_ALBEDO,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._albedoTexture)
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_SAMPLER_NORMAL,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._normalTexture)
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_SAMPLER_METALLIC_ROUGHNESS,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._metallicRoughnessTexture)
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_SAMPLER_AO,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._aoTexture)
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_SAMPLER_REFLECTION,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._reflectionTexture)
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_SAMPLER_LIGHTMAP,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._lightmapTexture)
        );
        this.addBindGroupEntryAt(
            MeshStandardMaterial.BINDING_SAMPLER_EMISSIVE,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._emissiveTexture)
        );
        this.appendExtensionBindGroupEntries();
    }

    /**
     * 绑定组访问入口：先同步动态反射纹理状态。
     *
     * @remarks
     * 动态探针在分辨率变化 / 设备恢复后会重建底层纹理并递增 `revision`；
     * 此处比较纹理引用、`revision` 与 `mipLevelCount`，必要时失效缓存 BindGroup 并刷新材质 UBO，
     * 避免继续采样旧的 cube 视图或使用过期 mip 层数。普通静态反射纹理只增加常数级比较。
     */
    public override get bindGroup(): GPUBindGroup {
        this._syncReflectionTextureState();
        return super.bindGroup;
    }

    private _syncReflectionTextureState(): void {
        const texture = this._reflectionTexture;
        const revision = texture ? (texture.revision ?? 0) : -1;
        const mipLevelCount = texture ? Math.max(1, texture.mipLevelCount ?? 1) : -1;
        if (this._reflectionSyncInitialized
            && this._reflectionSyncTexture === texture
            && this._reflectionSyncRevision === revision
            && this._reflectionSyncMipLevelCount === mipLevelCount) {
            return;
        }
        const wasInitialized = this._reflectionSyncInitialized;
        this._reflectionSyncInitialized = true;
        this._reflectionSyncTexture = texture;
        this._reflectionSyncRevision = revision;
        this._reflectionSyncMipLevelCount = mipLevelCount;
        if (wasInitialized) {
            this.invalidateBindGroup();
        }
        this.queueUpdateParams();
    }

    /**
     * 复制材质：贴图按引用共享、裁剪平面数组复制、PBR 参数与渲染状态一并复制。
     * 变体拥有独立 UBO/BindGroup；销毁变体时不会销毁共享贴图。
     */
    public clone(): MeshStandardMaterial {
        const variant = new MeshStandardMaterial({
            name: this.name,
            albedoColor: new Color3(this._albedoColor.r, this._albedoColor.g, this._albedoColor.b),
            albedoColorSpace: this._albedoColorSpace,
            opacity: this._opacity,
            transparent: this._transparent,
            depthWriteEnabled: this._depthWriteEnabled,
            blendMode: this._blendMode,
            colorWrite: this._colorWrite,
            depthCompare: this._depthCompare,
            stencilMode: this._stencilMode,
            stencilReference: this._stencilReference,
            side: this._side,
            instanceColorAlpha: this._instanceColorAlpha,
            vertexColors: this._vertexColors,
            vertexColorAlpha: this._vertexColorAlpha,
            clipPlanes: this._clipPlanes,
            localClipPlanes: this._localClipPlanes,
            clipIntersection: this._clipIntersection,
            clipEpsilon: this._clipEpsilon,
            albedoTexture: this._albedoTexture,
            normalTexture: this._normalTexture,
            metallicRoughnessTexture: this._metallicRoughnessTexture,
            aoTexture: this._aoTexture,
            reflectionTexture: this._reflectionTexture,
            metallic: this._metallic,
            roughness: this._roughness,
            reflectionIntensity: this._reflectionIntensity,
            albedoUvTransform: this._albedoUvTransform ?? undefined,
            normalUvTransform: this._normalUvTransform ?? undefined,
            metallicRoughnessUvTransform: this._metallicRoughnessUvTransform ?? undefined,
            aoUvTransform: this._aoUvTransform ?? undefined,
            lightmapUvTransform: this._lightmapUvTransform ?? undefined,
            albedoUvSet: this._albedoUvSet,
            normalUvSet: this._normalUvSet,
            metallicRoughnessUvSet: this._metallicRoughnessUvSet,
            aoUvSet: this._aoUvSet,
            lightmapUvSet: this._lightmapUvSet,
            emissiveUvSet: this._emissiveUvSet,
            alphaTest: this._alphaTest,
            normalScale: this._normalScale,
            occlusionStrength: this._occlusionStrength,
            emissiveTexture: this._emissiveTexture,
            emissiveColor: new Color3(this._emissiveColor.r, this._emissiveColor.g, this._emissiveColor.b),
            emissiveIntensity: this._emissiveIntensity,
            emissiveUvTransform: this._emissiveUvTransform ?? undefined,
        });
        variant.fogEnabled = this._fogEnabled;
        variant.renderOrder = this.renderOrder;
        variant.enabled = this.enabled;
        this.cloneExtensionsTo(variant);
        return variant;
    }

    /**
     * 释放材质资源。
     *
     * @param destroyTextures 是否同时销毁材质引用的贴图，默认 `false`。
     * 若 `reflectionTexture` / 其他贴图借用自动态探针、环境或资产缓存，
     * 请保持 `false` 并由所有者释放，或在销毁前清空对应引用。
     */
    public destroy(destroyTextures = false): void {
        if (this._uniformBufferRes) {
            ResourceManager.instance.release(this._uniformBufferRes);
            this._uniformBufferRes = null;
        }
        if (destroyTextures) {
            this._albedoTexture?.destroy();
            this._normalTexture?.destroy();
            this._metallicRoughnessTexture?.destroy();
            this._aoTexture?.destroy();
            this._reflectionTexture?.destroy();
            this._lightmapTexture?.destroy();
            this._emissiveTexture?.destroy();
        }
        super.destroy();
    }
}