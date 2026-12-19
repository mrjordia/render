import { AbstractMeshMaterial, AbstractMeshMaterialConfig } from "./abstract-mesh-material";
import { Nullable } from '../util/nullable';
import { ShaderManager } from '../shader/shader-manager';
import { ResourceManager } from "../core/resource/resource-manager";
import { GPUBufferResource } from "../core/resource/gpu-buffer-resource";
import { DefaultValue } from '../default-value';
import { MATERIAL_BIND_RESOURCE_KIND, UNIFORM_BUFFER_SIZE } from '../constant';
import { MATERIAL_UBO_RESERVED_FLOAT_OFFSET } from './clip-plane';
import { RenderableGeometry } from '../geometry/renderable-geometry';
import { AbstractTexture } from "../texture/abstract-texture";
import { Color3 } from '../math/color3';
import type { MaterialShaderContext } from './material-shader-context';
import { COLOR_SPACE } from '../color/color-space';
import type { MaterialHookMaterialKind } from './material-hooks';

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
    reflectionTexture: Nullable<AbstractTexture>;
    reflectionIntensity: number;
    lightmapTexture?: Nullable<AbstractTexture>;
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
}

/**
 * 标准 PBR 材质（metalness-roughness）。
 *
 * @remarks
 * 支持法线 / AO / 金属粗糙度等贴图；开启 `useEnvironment` 后走 IBL：
 * 镜面用 split-sum（预过滤 cube × BRDF LUT），漫反射用 SH9（需 `scene.config.environment`）。
 *
 * 支持全部 `MaterialExtension` 钩子：`vertexPosition`、`vertexNormal`、`vertexWorldPosition`、
 * `fragmentAlbedo`、`fragmentNormal`、`fragmentSurface`、`fragmentAfterLit`、`fragmentBeforeOutput`。
 * 使用 group 3 binding 0（材质 UBO）、1（默认采样器）、2..7（albedo / normal / metallicRoughness /
 * ao / reflection cube / lightmap），扩展槽位见 `MATERIAL_BIND_GROUP_INDEX`。
 * 扩展契约见 `AbstractMeshMaterial`。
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
    private _lightmapIntensity = 1;
    private _lightmapColorSpace: COLOR_SPACE = COLOR_SPACE.SRGB;
    private _envMapIntensity = 1;

    private _metallic: number;
    private _roughness: number;
    private _reflectionIntensity: number;
    /** IBL 开关（默认 false） */
    private _useEnvironment = false;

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

    constructor(config: Partial<MeshStandardMaterialConfig> = {}) {
        super(config);
        this._albedoTexture = config.albedoTexture ?? null;
        this._normalTexture = config.normalTexture ?? null;
        this._metallicRoughnessTexture = config.metallicRoughnessTexture ?? null;
        this._aoTexture = config.aoTexture ?? null;
        this._reflectionTexture = config.reflectionTexture ?? null;

        this._metallic = config.metallic ?? 0.0;
        this._roughness = config.roughness ?? 0.7;
        this._reflectionIntensity = config.reflectionIntensity ?? 1;
        this._lightmapTexture = config.lightmapTexture ?? null;
        this._lightmapIntensity = config.lightmapIntensity ?? 1;
        this._lightmapColorSpace = config.lightmapColorSpace ?? COLOR_SPACE.SRGB;
        this._envMapIntensity = config.envMapIntensity ?? 1;
        this._useEnvironment = config.useEnvironment === true;
    }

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

    public get reflectionTexture(): Nullable<AbstractTexture> { return this._reflectionTexture; }
    public set reflectionTexture(v: Nullable<AbstractTexture>) {
        if (this._reflectionTexture === v) return;
        this._reflectionTexture = v;
        this._onBindingsChanged();
    }

    public get metallic(): number { return this._metallic; }
    public set metallic(v: number) { this._metallic = Math.max(0, Math.min(1, v)); this.queueUpdateParams(); }

    public get roughness(): number { return this._roughness; }
    public set roughness(v: number) { this._roughness = Math.max(0.04, Math.min(1, v)); this.queueUpdateParams(); }

    public get reflectionIntensity(): number { return this._reflectionIntensity; }
    public set reflectionIntensity(v: number) { this._reflectionIntensity = v; this.queueUpdateParams(); }

    public get lightmapTexture(): Nullable<AbstractTexture> { return this._lightmapTexture; }
    public set lightmapTexture(v: Nullable<AbstractTexture>) {
        if (this._lightmapTexture === v) return;
        this._lightmapTexture = v;
        this._onBindingsChanged();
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
        if (this._normalTexture) defines.push('HAS_NORMAL_MAP');
        if (this._metallicRoughnessTexture) defines.push('HAS_METALROUGH_MAP');
        if (this._aoTexture) defines.push('HAS_AO_MAP');
        // IBL 开启时不再启用旧的单采样反射路径（否则会叠加两份镜面反射）。
        // 注意：预处理只支持 #ifdef/#else/#endif（没有 #ifndef），所以互斥在 TS 侧决定。
        if (this._reflectionTexture && !this._useEnvironment) defines.push('HAS_MATERIAL_REFLECTION');
        if (this._useEnvironment) defines.push('USE_IBL');
        if (this._lightmapTexture) {
            defines.push('HAS_LIGHTMAP');
            if (this._lightmapColorSpace === COLOR_SPACE.SRGB) defines.push('DECODE_LIGHTMAP_SRGB');
            if (geometry.hasUv2 === true) defines.push('USE_UV2');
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
        data[4] = this._metallic;
        data[5] = this._roughness;
        data[6] = this._reflectionTexture?.mipLevelCount ?? 1;
        data[7] = this._reflectionIntensity;
        data[MATERIAL_UBO_RESERVED_FLOAT_OFFSET] = this._lightmapIntensity;
        data[MATERIAL_UBO_RESERVED_FLOAT_OFFSET + 1] = this._envMapIntensity;
        this.writeClipPlaneUniformData();
        this.writeMaterialUbo();
    }

    protected setBindGroupEntries(): void {
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            GPUShaderStage.FRAGMENT,
            { buffer: this._uniformBufferRes!.buffer!, offset: 0, size: UNIFORM_BUFFER_SIZE }
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            DefaultValue.sampler
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._albedoTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._normalTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._metallicRoughnessTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._aoTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE,
            GPUShaderStage.FRAGMENT,
            this._reflectionTexture?.getView() ?? DefaultValue.emptyCubeTexture.getView()!
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._lightmapTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.appendExtensionBindGroupEntries();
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
        });
        variant.fogEnabled = this._fogEnabled;
        variant.renderOrder = this.renderOrder;
        variant.enabled = this.enabled;
        this.cloneExtensionsTo(variant);
        return variant;
    }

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
        }
        super.destroy();
    }
}