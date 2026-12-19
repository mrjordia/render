import { Nullable } from "../util/nullable";
import { AbstractGeometry, AbstractGeometryConfig } from "./abstract-geometry";
import { IndexInfo } from './vertex-input-bundle';

/**
 * 索引几何体配置。
 * @group 几何
 */
export interface AbstractIndexedGeometryConfig extends AbstractGeometryConfig {
}

/**
 * 索引几何体抽象基类（顶点属性 + 索引缓冲）。
 * @group 几何
 */
export abstract class AbstractIndexedGeometry extends AbstractGeometry {

    public get indexCount(): number {
        return this._vertexInputBundle.index!.count;
    }

    protected _indices!: Uint16Array | Uint32Array;

    public get indices(): Uint16Array | Uint32Array {
        return this._indices;
    }

    public get indexBuffer(): Nullable<IndexInfo> {
        return this._vertexInputBundle.index;
    }

    public get indexFormat(): GPUIndexFormat {
        return this._vertexInputBundle.index!.format!;
    }

    public initWebGPUBuffers(): void {
        if (this.initialized) return;
        super.initWebGPUBuffers();
        this._vertexInputBundle.setIndex(this._indices);
    }

    /**
     * 索引几何体支持 `subMeshes`：以 CPU 索引数组长度为范围校验上限。
     * `generateData()` 完成后即可用，因此构造配置中的 `subMeshes` 可在 GPU 初始化前校验。
     */
    protected override getSubMeshIndexLimit(): number | null {
        if (this._indices) return this._indices.length;
        return this.indexBuffer?.count ?? 0;
    }

}