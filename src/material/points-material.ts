import { AbstractMaterial, AbstractMaterialConfig } from "./abstract-material";
import { MATERIAL_BIND_RESOURCE_KIND, POINT_SIZE_MODE, TOPOLOGY, UNIFORM_BUFFER_SIZE } from "../constant";
import { Nullable } from "../util/nullable";
import { ShaderManager } from "../shader/shader-manager";
import { ResourceManager } from "../core/resource/resource-manager";
import { GPUBufferResource } from "../core/resource/gpu-buffer-resource";
import { DefaultValue } from "../default-value";
import { AbstractTexture } from "../texture/abstract-texture";
import { PointsGeometry } from "../geometry/points-geometry";
import type { RenderableGeometry } from '../geometry/renderable-geometry';
import type { MaterialShaderContext } from './material-shader-context';

/**
 * 点精灵材质配置。
 * @group 材质
 */
export interface PointsMaterialConfig extends AbstractMaterialConfig {
    pointSize: number;
    sizeMode: POINT_SIZE_MODE;
    albedoTexture: Nullable<AbstractTexture>;
}

/**
 * 点精灵材质（供 `PointsGeometry` 等点集几何使用）。
 * @group 材质
 */
export class PointsMaterial extends AbstractMaterial {
    private _pointSize: number;
    private _sizeMode: POINT_SIZE_MODE;
    private _albedoTexture: Nullable<AbstractTexture>;
    protected readonly PARAM_OFFSET = 0;

    public static readonly BINDING_TEXTURE_ALBEDO = 2;
    public static readonly BINDING_TEXTURE_ALBEDO_KEY = 'bindingMaterialTextureAlbedo';

    constructor(config: Partial<PointsMaterialConfig> = {}) {
        super(config);
        this._pointSize = config.pointSize ?? 1;
        this._sizeMode = config.sizeMode ?? POINT_SIZE_MODE.PERSPECTIVE;
        this._albedoTexture = config.albedoTexture ?? null;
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
        const data = new Float32Array([
            this._albedoColor.r, this._albedoColor.g, this._albedoColor.b, this._opacity,
            this._pointSize, this._sizeMode === POINT_SIZE_MODE.PERSPECTIVE ? 1 : 0
        ]);
        this._uniformBufferRes!.write(data, this.PARAM_OFFSET);
    }

    protected setBindGroupEntries(): void {
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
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
            this._albedoTexture?.getView() ?? DefaultValue.emptyTexture.getView()!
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