import { AbstractMaterialConfig } from "./abstract-material";
import { AbstractMaterial } from "./abstract-material";
import { TOPOLOGY, UNIFORM_BUFFER_SIZE } from "../constant";
import { ShaderManager } from "../shader/shader-manager";
import { BasePointsGeometry } from "../geometry/base-points-geometry";
import type { RenderableGeometry } from '../geometry/renderable-geometry';
import type { MaterialShaderContext } from './material-shader-context';
import { ResourceManager } from "../core/resource/resource-manager";
import { GPUBufferResource } from "../core/resource/gpu-buffer-resource";

/**
 * 点材质配置（基础）。
 * @group 材质
 */
export interface BasePointsMaterialConfig extends AbstractMaterialConfig {
}

/**
 * 点材质（供 `BasePointsGeometry` 等点集几何使用）。
 * @group 材质
 */
export class BasePointsMaterial extends AbstractMaterial {

    public static readonly BINDING_TEXTURE_ALBEDO = 2;
    public static readonly BINDING_TEXTURE_ALBEDO_KEY = 'bindingMaterialTextureAlbedo';

    constructor(config: Partial<BasePointsMaterialConfig> = {}) {
        super(config);
    }

    public get topology(): TOPOLOGY {
        return TOPOLOGY.POINT_LIST;
    }

    private _collectDefines(geometry: BasePointsGeometry, context?: MaterialShaderContext): string[] {
        const def: string[] = [];
        if (this.fogEnabled) def.push('USE_FOG');
        this.collectVertexColorSrgbDefines(def, context, true, geometry.colorsColorSpace);
        this.collectOutputDefines(def, context);
        return def;
    }

    public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        return this._collectDefines(geometry as BasePointsGeometry, context);
    }

    public getShaderCode(geometry: BasePointsGeometry, context?: MaterialShaderContext): string {
        this._shaderPublic.set(BasePointsGeometry.COLOR_LOCATION_KEY, BasePointsGeometry.COLOR_LOCATION);
        this._shaderPublic.set(BasePointsMaterial.BINDING_TEXTURE_ALBEDO_KEY, BasePointsMaterial.BINDING_TEXTURE_ALBEDO);
        const def = this._collectDefines(geometry, context);
        return ShaderManager.get(['base-points/vertex', 'base-points/fragment'], def, this._shaderPublic);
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
        // const data = new Float32Array([
        //     this._albedoColor.r, this._albedoColor.g, this._albedoColor.b, this._opacity,
        // ]);
        // this._uniformBufferRes!.write(data, this.PARAM_OFFSET);
    }
    protected setBindGroupEntries(): void {
    }
}