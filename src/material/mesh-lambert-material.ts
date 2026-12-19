import { AbstractMeshMaterial, AbstractMeshMaterialConfig } from "./abstract-mesh-material";
import { Color3 } from '../math/color3';
import * as Algebra from '../math/algebra';
import { Nullable } from '../util/nullable';
import { ShaderManager } from "../shader/shader-manager";
import { ResourceManager } from "../core/resource/resource-manager";
import { GPUBufferResource } from "../core/resource/gpu-buffer-resource";
import { DefaultValue } from "../default-value";
import { MATERIAL_BIND_RESOURCE_KIND, UNIFORM_BUFFER_SIZE } from "../constant";
import { AbstractTexture } from "../texture/abstract-texture";
import { RenderableGeometry } from "../geometry/renderable-geometry";
import type { MaterialShaderContext } from './material-shader-context';
import type { MaterialHookMaterialKind } from './material-hooks';

/**
 * 兰伯特材质配置。
 * @group 材质
 */
export interface MeshLambertMaterialConfig extends AbstractMeshMaterialConfig {
    albedoTexture: AbstractTexture;
}

/**
 * 兰伯特材质：低成本漫反射光照（无镜面高光 / IBL）。
 *
 * @remarks
 * 支持 `MaterialExtension` 钩子：`vertexPosition`、`vertexNormal`、`vertexWorldPosition`、
 * `fragmentAlbedo`、`fragmentNormal`、`fragmentAfterLit`、`fragmentBeforeOutput`；
 * 不支持 `fragmentSurface`（注册时告警并忽略）。使用 group 3 binding 0（材质 UBO）、
 * 1（默认采样器）、2（albedo 贴图），扩展槽位见 `MATERIAL_BIND_GROUP_INDEX`。
 * 扩展契约见 `AbstractMeshMaterial`。
 * @group 材质
 */
export class MeshLambertMaterial extends AbstractMeshMaterial {

    protected readonly MATERIAL_PARAMS_OFFSET = 0;

    protected override get extensionMaterialKind(): MaterialHookMaterialKind {
        return 'lambert';
    }

    private _albedoTexture: Nullable<AbstractTexture> = null;

    constructor(config: Partial<MeshLambertMaterialConfig> = {}) {
        super(config);
        this._albedoTexture = config.albedoTexture ?? null;
    }

    public get albedoTexture(): Nullable<AbstractTexture> { return this._albedoTexture; }

    public set albedoTexture(texture: Nullable<AbstractTexture>) {
        if (this._albedoTexture === texture) return;
        this._albedoTexture = texture;
        // 贴图属于 BindGroup 资源，且 colorSpace 会影响 DECODE_ALBEDO_SRGB define
        this.invalidateBindGroup();
        this.invalidateFeatureKey();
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
        if (this.fogEnabled) def.push('USE_FOG');
        this.collectClipDefines(def);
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
        this.writeClipPlaneUniformData();
        this.writeMaterialUbo();
    }

    protected setBindGroupEntries(): void {
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            GPUShaderStage.FRAGMENT,
            { buffer: this._uniformBufferRes?.buffer!, offset: 0, size: UNIFORM_BUFFER_SIZE }
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            DefaultValue.sampler
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._albedoTexture?.getView() ?? DefaultValue.emptyTexture.getView()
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