import { AbstractGeometry } from './abstract-geometry';
import { InstanceSource } from './instance-buffer';
import { RenderableGeometry } from './renderable-geometry';
import { IndexInfo, VertexBuffer } from './vertex-input-bundle';
import type { GeometrySubMesh } from './geometry-sub-mesh';
import { Aabb } from '../math/aabb';
import { Sphere } from '../math/sphere';
import { Nullable } from '../util/nullable';
import { COLOR_SPACE } from '../color/color-space';

/** 以"可选索引"方式读取几何体的索引信息，兼容 BasePoints/BaseLine 等非索引几何体 */
interface IndexedSource {
    readonly indexBuffer?: Nullable<IndexInfo>;
}

/**
 * 实例化绑定：把"可共享的几何体"与"批独占的实例缓冲"组合成一次绘制的顶点输入。
 *
 * 设计要点：
 *  - **不复制基础顶点数据**：布局与缓冲都是"基础几何体 + 实例槽"的拼接，因此同一份
 *    几何体可被多个批次复用；
 *  - **不污染几何体包围体**：`boundingSphere` / `aabb` 原样沿用几何体（本地模型空间），
 *    实例批的聚合包围体由组件侧计算；
 *  - **槽位顺序即绑定顺序**：`getVertexBufferLayouts()` 与 `gatherGPUBuffers()` 都是
 *    "基础几何体槽位（0..n-1）→ 实例槽（n）"，渲染层按返回顺序直接绑定；
 *  - **`subMeshes` 原样转发**：基础几何体的材质分段在实例化批次中保持可用，
 *    渲染 / 阴影 / 拾取可继续按子网格范围与材质槽处理；空数组表示整几何体单材质绘制；
 *  - 实例矩阵语义为"批内局部矩阵"：`world = transform.world * instanceMatrix`，
 *    与 three.js `InstancedMesh`、Babylon `InstancedMesh` 一致。
 *
 * 管线缓存键包含实例布局（stride），因此"带颜色 / 不带颜色"会得到不同管线。
 * @group 几何
 */
export class InstanceBinding implements RenderableGeometry {

    private readonly _base: AbstractGeometry;
    private readonly _instances: InstanceSource;

    /**
     * @param base 要复用的基础几何体
     * @param instances 批独占的实例数据源
     */
    constructor(base: AbstractGeometry, instances: InstanceSource) {
        this._base = base;
        this._instances = instances;
    }

    /** 被封装的共享几何体 */
    public get baseGeometry(): AbstractGeometry {
        return this._base;
    }

    /** 批独占的实例数据源（CPU InstanceBuffer 或 GPU 计算写入的实例缓冲） */
    public get instanceBuffer(): InstanceSource {
        return this._instances;
    }

    /** 实例槽位下标（= 基础几何体槽位数量） */
    public get instanceSlot(): number {
        return this._base.getVertexBufferLayouts().length;
    }

    /** 基础几何体的世界前包围球（本地模型空间，不随实例扩张）。 */
    public get boundingSphere(): Sphere {
        return this._base.boundingSphere;
    }

    /** 基础几何体的 AABB（本地模型空间，不随实例扩张）。 */
    public get aabb(): Aabb {
        return this._base.aabb;
    }

    /** 顶点数（仅基础几何体）。 */
    public get vertexCount(): number {
        return this._base.vertexCount;
    }

    /** 实例数量。 */
    public get instanceCount(): number {
        return this._instances.count;
    }

    /** 基础几何体是否为蒙皮。 */
    public get isSkinned(): boolean {
        return this._base.isSkinned;
    }

    /** 恒为 `true`（本类表示实例化几何）。 */
    public get isInstanced(): boolean {
        return true;
    }

    /** 基础几何体是否含切线。 */
    public get hasTangents(): boolean {
        return this._base.hasTangents;
    }

    /** 基础几何体是否含每顶点颜色。 */
    public get hasVertexColors(): boolean {
        return this._base.hasVertexColors;
    }

    /** 实例数据是否含每实例颜色。 */
    public get hasInstanceColor(): boolean {
        return this._instances.withColor;
    }

    /** 每实例颜色的颜色空间（默认 sRGB）。 */
    public get instanceColorSpace(): COLOR_SPACE {
        return this._instances.colorSpace ?? COLOR_SPACE.SRGB;
    }

    /** 顶点缓冲：基础几何体各槽位 + 末尾实例缓冲。 */
    public get vertexBuffers(): VertexBuffer[] {
        const source = this._instances.getSource();
        return [...this._base.vertexBuffers, { gpuBuffer: source.gpuBuffer, byteLength: source.byteLength }];
    }

    /** 索引信息（兼容非索引几何体，可能为 null）。 */
    public get indexBuffer(): Nullable<IndexInfo> {
        return (this._base as unknown as IndexedSource).indexBuffer ?? null;
    }

    /** 索引数量。 */
    public get indexCount(): number {
        return this.indexBuffer?.count ?? 0;
    }

    /** 索引格式。 */
    public get indexFormat(): GPUIndexFormat | undefined {
        return this.indexBuffer?.format;
    }

    /** 基础几何体的子网格 / 材质分段（原样转发；空数组表示整几何体单材质绘制）。 */
    public get subMeshes(): ReadonlyArray<GeometrySubMesh> {
        return this._base.subMeshes;
    }

    /**
     * 获取管线签名（基础几何体签名 + 实例 stride；带不带颜色会得到不同签名）。
     * @returns 管线签名
     */
    public getPipelineSignature(): string {
        return `${this._base.getPipelineSignature()}|instance:${this._instances.strideBytes}`;
    }

    /**
     * 顶点缓冲布局：基础几何体各槽位 + 末尾实例槽。
     * @returns 顶点缓冲布局数组
     */
    public getVertexBufferLayouts(): GPUVertexBufferLayout[] {
        return [...this._base.getVertexBufferLayouts(), this._instances.getLayout()];
    }

    /**
     * 收集本次绘制要绑定的 GPU 缓冲：基础几何体各槽位 + 末尾实例缓冲。
     * @param out 写入缓冲的数组
     * @returns 使用的槽位数量
     */
    public gatherGPUBuffers(out: Array<GPUBuffer | undefined>): number {
        const slotCount = this._base.gatherGPUBuffers(out);
        out[slotCount] = this._instances.getSource().gpuBuffer ?? undefined;
        return slotCount + 1;
    }
}
