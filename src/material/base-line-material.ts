import { AbstractMaterial, AbstractMaterialConfig } from "./abstract-material";
import { TOPOLOGY } from "../constant";
import { ShaderManager } from "../shader/shader-manager";
import { AbstractMeshGeometry } from "../geometry/abstract-mesh-geometry";
import { BaseLineGeometry } from "../geometry/base-line-geometry";
import type { RenderableGeometry } from '../geometry/renderable-geometry';
import type { MaterialShaderContext } from './material-shader-context';

/**
 * 线材质配置。
 * @group 材质
 */
export interface BaseLineMaterialConfig extends AbstractMaterialConfig {
    drawMode: TOPOLOGY.LINE_LIST | TOPOLOGY.LINE_STRIP;
}

/**
 * 线材质（供 `BaseLineGeometry` 等线框 / 线条几何使用）。
 * @group 材质
 */
export class BaseLineMaterial extends AbstractMaterial {

    private _drawMode: TOPOLOGY.LINE_LIST | TOPOLOGY.LINE_STRIP;

    public static readonly BINDING_TEXTURE_ALBEDO = 2;
    public static readonly BINDING_TEXTURE_ALBEDO_KEY = 'bindingMaterialTextureAlbedo';

    constructor(config: Partial<BaseLineMaterialConfig> = {}) {
        super(config);
        this._drawMode = config.drawMode ?? TOPOLOGY.LINE_LIST;
    }

    public get topology(): TOPOLOGY {
        return this._drawMode;
    }

    private _collectDefines(geometry: BaseLineGeometry, context?: MaterialShaderContext): string[] {
        const def: string[] = [];
        if (this.fogEnabled) def.push('USE_FOG');
        this.collectVertexColorSrgbDefines(def, context, true, geometry.colorsColorSpace);
        this.collectOutputDefines(def, context);
        return def;
    }

    public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        return this._collectDefines(geometry as BaseLineGeometry, context);
    }

    public getShaderCode(geometry: BaseLineGeometry, context?: MaterialShaderContext): string {
        this._shaderPublic.set(BaseLineGeometry.COLOR_LOCATION_KEY, BaseLineGeometry.COLOR_LOCATION);
        this._shaderPublic.set(BaseLineMaterial.BINDING_TEXTURE_ALBEDO_KEY, BaseLineMaterial.BINDING_TEXTURE_ALBEDO);

        const def = this._collectDefines(geometry, context);
        return ShaderManager.get(['base-line/vertex', 'base-line/fragment'], def, this._shaderPublic);
    }

    protected setBindGroupEntries(): void {
    }

    protected initUniformBuffer(): void {

    }

    protected updateMaterialParamsInternal(): void {

    }
}