import { AbstractMeshMaterial, AbstractMeshMaterialConfig } from "./abstract-mesh-material";
import { Color3 } from '../math/color3';
import * as Algebra from '../math/algebra';
import { Nullable } from '../util/nullable';
import { ShaderManager } from "../shader/shader-manager";
import { ResourceManager } from "../core/resource/resource-manager";
import { GPUBufferResource } from "../core/resource/gpu-buffer-resource";
import { DefaultValue } from "../default-value";
import { MATERIAL_BINDING_SLOT, MATERIAL_BIND_RESOURCE_KIND, UNIFORM_BUFFER_SIZE } from "../constant";
import { resolveMaterialTextureSampler } from './material-layout';
import { AbstractTexture } from "../texture/abstract-texture";
import { RenderableGeometry } from "../geometry/renderable-geometry";
import type { MaterialShaderContext } from './material-shader-context';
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
 * 兰伯特材质配置。
 * @group 材质
 */
export interface MeshLambertMaterialConfig extends AbstractMeshMaterialConfig {
    albedoTexture: AbstractTexture;
    /** albedo 贴图 UV 变换 override；省略时回退纹理自身 `uvOffset / uvScale / uvRotation`。 */
    albedoUvTransform?: TextureUvTransform | null;
    /** albedo 贴图使用的 UV 集；默认 UV0。 */
    albedoUvSet?: TextureUvSet;
    /**
     * alpha 测试阈值（默认 `0` 表示关闭）；`finalAlpha < alphaTest` 的片元会被丢弃，范围 `[0, 1]`。
     * 开启后 albedo 贴图 alpha 会参与最终 alpha 计算。
     */
    alphaTest?: number;
}

/**
 * 兰伯特材质：低成本漫反射光照（无镜面高光 / IBL）。
 *
 * @remarks
 * 支持 `alphaTest` 阈值裁剪（`> 0` 时丢弃 `finalAlpha < alphaTest` 的片元，albedo 贴图 alpha 参与最终 alpha）。
 * 支持 `MaterialExtension` 钩子：`vertexPosition`、`vertexNormal`、`vertexWorldPosition`、
 * `fragmentAlbedo`、`fragmentNormal`、`fragmentAfterLit`、`fragmentBeforeOutput`；
 * 不支持 `fragmentSurface`（注册时告警并忽略）。使用 group 3 binding 0（材质 UBO）、
 * 1（扩展默认采样器）、2（albedo 贴图）、17（albedo 采样器），扩展槽位见 `MATERIAL_BIND_GROUP_INDEX`。
 * 扩展契约见 `AbstractMeshMaterial`。
 * @group 材质
 */
export class MeshLambertMaterial extends AbstractMeshMaterial {

    protected readonly MATERIAL_PARAMS_OFFSET = 0;

    protected override get extensionMaterialKind(): MaterialHookMaterialKind {
        return 'lambert';
    }

    private _albedoTexture: Nullable<AbstractTexture> = null;
    private _albedoUvTransform: TextureUvTransform | null = null;
    private _albedoUvSet: TextureUvSet = TEXTURE_UV_SET.UV0;

    constructor(config: Partial<MeshLambertMaterialConfig> = {}) {
        super(config);
        this._albedoTexture = config.albedoTexture ?? null;
        this._albedoUvTransform = cloneTextureUvTransform(config.albedoUvTransform);
        this._albedoUvSet = normalizeTextureUvSet(config.albedoUvSet);
        this._alphaTest = this.normalizeAlphaTest(config.alphaTest);
    }

    /** alpha 测试阈值（`0` 关闭，范围 `[0, 1]`）；`> 0` 时丢弃 `finalAlpha < alphaTest` 的片元。 */
    public get alphaTest(): number { return this._alphaTest; }

    public set alphaTest(value: number) { this.setAlphaTestValue(value); }

    public get albedoTexture(): Nullable<AbstractTexture> { return this._albedoTexture; }

    /** albedo 贴图 UV 变换 override；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get albedoUvTransform(): TextureUvTransform | null { return this._albedoUvTransform; }

    public set albedoUvTransform(value: TextureUvTransform | null | undefined) {
        this._albedoUvTransform = cloneTextureUvTransform(value);
        this.queueUpdateParams();
    }

    /** albedo 贴图使用的 UV 集；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get albedoUvSet(): TextureUvSet { return this._albedoUvSet; }
    public set albedoUvSet(value: TextureUvSet) {
        const next = normalizeTextureUvSet(value);
        if (this._albedoUvSet === next) return;
        this._albedoUvSet = next;
        this.queueUpdateParams();
    }

    public set albedoTexture(texture: Nullable<AbstractTexture>) {
        if (this._albedoTexture === texture) return;
        this._albedoTexture = texture;
        // 贴图属于 BindGroup 资源，且 colorSpace 会影响 DECODE_ALBEDO_SRGB define
        this.invalidateBindGroup();
        this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    protected computeFeatureKey(): string {
        return `${super.computeFeatureKey()}:ats:${this._albedoTexture?.colorSpace ?? '-'}`;
    }

    private _collectDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        const def: string[] = [];
        if (geometry.hasTangents) {
            def.push('USE_TANGENT');
        }
        if (geometry.isSkinned) {
            def.push('USE_SKINNING');
        }
        if (geometry.isInstanced) {
            def.push('USE_INSTANCING');
            if (geometry.hasInstanceColor) def.push('USE_INSTANCE_COLOR');
        }
        if (geometry.hasInstanceColor && this.instanceColorAlpha) def.push('USE_INSTANCE_COLOR_ALPHA');
        if (geometry.hasUv2 === true) def.push('USE_UV2');
        if (this.fogEnabled) def.push('USE_FOG');
        this.collectClipDefines(def);
        this.collectAlphaTestDefines(def);
        this.collectVertexColorDefines(def, geometry);
        this.collectAlbedoSrgbDefines(def, context, this._albedoTexture?.colorSpace ?? null);
        this.collectInstanceColorSrgbDefines(def, context, geometry.hasInstanceColor, geometry.instanceColorSpace);
        this.collectOutputDefines(def, context);
        this.collectExtensionDefines(def);
        return def;
    }

    public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        return this._collectDefines(geometry, context);
    }

    public getShaderCode(geometry: RenderableGeometry, context?: MaterialShaderContext): string {
        const def = this._collectDefines(geometry, context);
        this.prepareMaterialExtensionWgsl();
        return ShaderManager.get(['lambert/vertex', 'lambert/fragment'], def, this._shaderPublic);
    }

    protected initUniformBuffer(): void {
        if (this._uniformBufferRes) {
            ResourceManager.instance.release(this._uniformBufferRes);
        }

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
        this.writeClipPlaneUniformData();
        writeTextureUvTransforms(data, [
            resolveMaterialTextureUvTransform(this._albedoUvTransform, this._albedoTexture),
        ]);
        writeTextureUvSetMask(data, { albedo: this._albedoUvSet });
        this.writeMaterialUbo();
    }

    protected setBindGroupEntries(): void {
        this.addBindGroupEntryAt(
            MATERIAL_BINDING_SLOT.MATERIAL_UBO,
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            GPUShaderStage.FRAGMENT,
            { buffer: this._uniformBufferRes?.buffer!, offset: 0, size: UNIFORM_BUFFER_SIZE }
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
            AbstractMeshMaterial.BINDING_SAMPLER_ALBEDO,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._albedoTexture)
        );
        this.appendExtensionBindGroupEntries();
    }

    public set albedoColor(color: Color3) {
        Algebra.Copy(color, this._albedoColor);
        this.updateMaterialParamsInternal();
    }
    public get albedoColor(): Color3 { return this._albedoColor; }

    public set opacity(opacity: number) {
        this._opacity = Math.max(0, Math.min(1, opacity));
        this.updateMaterialParamsInternal();
    }
    public get opacity(): number { return this._opacity; }

    /**
     * 复制材质：贴图按引用共享、裁剪平面数组复制、渲染状态一并复制。
     * 变体拥有独立 UBO/BindGroup；销毁变体时不会销毁共享贴图。
     */
    public clone(): MeshLambertMaterial {
        const variant = new MeshLambertMaterial({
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
            albedoTexture: this._albedoTexture ?? undefined,
            albedoUvTransform: this._albedoUvTransform ?? undefined,
            albedoUvSet: this._albedoUvSet,
            alphaTest: this._alphaTest,
        });
        variant.fogEnabled = this._fogEnabled;
        variant.renderOrder = this.renderOrder;
        variant.enabled = this.enabled;
        this.cloneExtensionsTo(variant);
        return variant;
    }

    public destroy(destroyTexture?: boolean): void {
        if (this._uniformBufferRes) {
            ResourceManager.instance.release(this._uniformBufferRes);
            this._uniformBufferRes = null;
        }

        if (this._albedoTexture && destroyTexture) {
            this._albedoTexture.destroy();
            this._albedoTexture = null;
        }

        super.destroy();
    }
}