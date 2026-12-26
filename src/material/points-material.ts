import { AbstractMaterial, AbstractMaterialConfig } from "./abstract-material";
import { MATERIAL_BINDING_SLOT, MATERIAL_BIND_RESOURCE_KIND, POINT_SIZE_MODE, TOPOLOGY, UNIFORM_BUFFER_SIZE } from "../constant";
import { resolveMaterialTextureSampler } from './material-layout';
import { Nullable } from "../util/nullable";
import { ShaderManager } from "../shader/shader-manager";
import { ResourceManager } from "../core/resource/resource-manager";
import { GPUBufferResource } from "../core/resource/gpu-buffer-resource";
import { DefaultValue } from "../default-value";
import { AbstractTexture } from "../texture/abstract-texture";
import { PointsGeometry } from "../geometry/points-geometry";
import type { RenderableGeometry } from '../geometry/renderable-geometry';
import type { MaterialShaderContext } from './material-shader-context';
import { MATERIAL_UBO_FLOATS } from './clip-plane';
import {
    cloneTextureUvTransform,
    resolveMaterialTextureUvTransform,
    writeTextureUvTransforms,
} from './texture-transform';
import type { TextureUvTransform } from './texture-transform';

/**
 * 点精灵材质配置。
 * @group 材质
 */
export interface PointsMaterialConfig extends AbstractMaterialConfig {
    pointSize: number;
    sizeMode: POINT_SIZE_MODE;
    albedoTexture: Nullable<AbstractTexture>;
    /** albedo 贴图 UV 变换 override；省略时回退纹理自身 `uvOffset / uvScale / uvRotation`。 */
    albedoUvTransform?: TextureUvTransform | null;
}

/**
 * 点精灵材质（供 `PointsGeometry` 等点集几何使用）。
 * 使用 group 3 binding 0（UBO）、1（默认采样器）、2（albedo 贴图）、17（albedo 采样器）。
 * @group 材质
 */
export class PointsMaterial extends AbstractMaterial {
    private _pointSize: number;
    private _sizeMode: POINT_SIZE_MODE;
    private _albedoTexture: Nullable<AbstractTexture>;
    private _albedoUvTransform: TextureUvTransform | null = null;
    private readonly _pointUboData = new Float32Array(MATERIAL_UBO_FLOATS);
    protected readonly PARAM_OFFSET = 0;

    public static readonly BINDING_TEXTURE_ALBEDO = 2;
    public static readonly BINDING_TEXTURE_ALBEDO_KEY = 'bindingMaterialTextureAlbedo';
    public static readonly BINDING_SAMPLER_ALBEDO = MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START;

    constructor(config: Partial<PointsMaterialConfig> = {}) {
        super(config);
        this._pointSize = config.pointSize ?? 1;
        this._sizeMode = config.sizeMode ?? POINT_SIZE_MODE.PERSPECTIVE;
        this._albedoTexture = config.albedoTexture ?? null;
        this._albedoUvTransform = cloneTextureUvTransform(config.albedoUvTransform);
    }

    public get topology(): TOPOLOGY {
        return TOPOLOGY.TRIANGLE_LIST;
    }

    protected computeFeatureKey(): string {
        return `${super.computeFeatureKey()}:ats:${this._albedoTexture?.colorSpace ?? '-'}`;
    }

    private _collectDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        const def: string[] = [];
        if (this.fogEnabled) def.push('USE_FOG');
        this.collectAlbedoSrgbDefines(def, context, this._albedoTexture?.colorSpace ?? null, true);
        this.collectInstanceColorSrgbDefines(def, context, geometry.hasInstanceColor, geometry.instanceColorSpace);
        this.collectOutputDefines(def, context);
        return def;
    }

    public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        return this._collectDefines(geometry, context);
    }

    public getShaderCode(geometry: PointsGeometry, context?: MaterialShaderContext): string {
        this._shaderPublic.set(PointsGeometry.UV_LOCATION_KEY, PointsGeometry.UV_LOCATION);
        this._shaderPublic.set(PointsGeometry.INSTANCE_POSITION_LOCATION_KEY, PointsGeometry.INSTANCE_POSITION_LOCATION);
        this._shaderPublic.set(PointsGeometry.INSTANCE_COLOR_LOCATION_KEY, PointsGeometry.INSTANCE_COLOR_LOCATION);
        this._shaderPublic.set(PointsGeometry.INSTANCE_SIZE_LOCATION_KEY, PointsGeometry.INSTANCE_SIZE_LOCATION);
        this._shaderPublic.set(PointsGeometry.INSTANCE_UV_LOCATION_KEY, PointsGeometry.INSTANCE_UV_LOCATION);
        this._shaderPublic.set(PointsMaterial.BINDING_TEXTURE_ALBEDO_KEY, PointsMaterial.BINDING_TEXTURE_ALBEDO);

        const def = this._collectDefines(geometry, context);
        return ShaderManager.get(['points/vertex', 'points/fragment'], def, this._shaderPublic);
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
        const data = this._pointUboData;
        data.fill(0);
        data[0] = this._albedoColor.r;
        data[1] = this._albedoColor.g;
        data[2] = this._albedoColor.b;
        data[3] = this._opacity;
        data[4] = this._pointSize;
        data[5] = this._sizeMode === POINT_SIZE_MODE.PERSPECTIVE ? 1 : 0;
        writeTextureUvTransforms(data, [
            resolveMaterialTextureUvTransform(this._albedoUvTransform, this._albedoTexture),
        ]);
        this.extendPointUboData(data);
        this._uniformBufferRes!.write(data, this.PARAM_OFFSET);
    }

    /** 子类扩展 PointUBO 保留字段的写入入口（在基础字段填充后、上传前调用）。 */
    protected extendPointUboData(_data: Float32Array): void { }

    protected setBindGroupEntries(): void {
        this.addBindGroupEntryAt(
            MATERIAL_BINDING_SLOT.MATERIAL_UBO,
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
            { buffer: this._uniformBufferRes?.buffer!, offset: 0, size: UNIFORM_BUFFER_SIZE }
        );
        this.addBindGroupEntryAt(
            MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            DefaultValue.sampler
        );
        this.addBindGroupEntryAt(
            PointsMaterial.BINDING_TEXTURE_ALBEDO,
            MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            GPUShaderStage.FRAGMENT,
            this._albedoTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
        );
        this.addBindGroupEntryAt(
            PointsMaterial.BINDING_SAMPLER_ALBEDO,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialTextureSampler(this._albedoTexture)
        );
    }

    public get pointSize() { return this._pointSize; }
    public set pointSize(v: number) {
        this._pointSize = v;
        this.updateMaterialParamsInternal();
    }
    public get sizeMode() { return this._sizeMode; }
    public set sizeMode(m: POINT_SIZE_MODE) {
        this._sizeMode = m;
        this.updateMaterialParamsInternal();
    }
    public get pointTexture() { return this._albedoTexture; }
    public set pointTexture(tex: Nullable<AbstractTexture>) {
        if (this._albedoTexture === tex) return;
        this._albedoTexture = tex;
        // 贴图变化：bindGroup 需要重建；colorSpace 可能改变 DECODE_ALBEDO_SRGB
        this.invalidateBindGroup();
        this.invalidateFeatureKey();
        this.queueUpdateParams();
    }

    /** albedo 贴图 UV 变换 override；只更新材质 UBO，不重建管线或 BindGroup。 */
    public get albedoUvTransform(): TextureUvTransform | null { return this._albedoUvTransform; }
    public set albedoUvTransform(value: TextureUvTransform | null | undefined) {
        this._albedoUvTransform = cloneTextureUvTransform(value);
        this.queueUpdateParams();
    }

    public destroy(destroyTex = false): void {
        if (this._uniformBufferRes) {
            ResourceManager.instance.release(this._uniformBufferRes);
            this._uniformBufferRes = null;
        }
        if (destroyTex && this._albedoTexture) this._albedoTexture.destroy();
        super.destroy();
    }
}