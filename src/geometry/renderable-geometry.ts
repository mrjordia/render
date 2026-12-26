import type { Aabb } from '../math/aabb';
import type { Sphere } from '../math/sphere';
import type { Nullable } from '../util/nullable';
import type { IndexInfo, VertexBuffer } from './vertex-input-bundle';
import type { GeometrySubMesh } from './geometry-sub-mesh';
import type { COLOR_SPACE } from '../color/color-space';

/**
 * 一次绘制所需的顶点输入契约。
 *
 * 设计目的：
 *  - 让管线创建 / 绘制提交 / 阴影编译等通用路径只依赖"顶点输入"这一件事，
 *    而不是具体的几何子类；
 *  - 几何体（`AbstractGeometry`）与"几何体 + 实例缓冲"的组合（实例绑定）
 *    都满足该契约，从而在保持几何体可共享的前提下支持实例渲染。
 *
 * 不变量：
 *  - `boundingSphere` / `aabb` 始终表示**本地模型包围体**；实例批的聚合包围体
 *    属于组件侧（`GraphicComponent.localBoundingSphere` / `localAabb`），不得写回几何体；
 *  - `instanceCount` 表示"本次绘制产生的实例数"，非实例化几何体固定为 1；
 *  - 索引相关成员是可选的：`BasePointsGeometry` / `BaseLineGeometry` 等非索引几何体
 *    没有索引缓冲，读取前必须判空；
 *  - `subMeshes` 为可选子网格 / 材质分段描述：未提供或空数组表示按单材质完整绘制；
 *    非空时由渲染 / 阴影 / 拾取按每个 {@link GeometrySubMesh} 的索引区间与材质映射处理；
 *  - 实例绑定（`InstanceBinding`）必须原样转发基础几何体的 `subMeshes`，不得吞掉材质分段；
 *  - `getVertexBufferLayouts()` 与 `gatherGPUBuffers()` 的槽位顺序必须严格一致。
 */
export interface RenderableGeometry {
    /** 本地模型包围球（用于视锥剔除） */
    readonly boundingSphere: Sphere;
    /** 本地模型轴对齐包围盒（用于阴影范围计算） */
    readonly aabb: Aabb;

    /** 顶点数 */
    readonly vertexCount: number;
    /** 本次绘制的实例数；非实例化几何体为 1 */
    readonly instanceCount: number;

    /** 是否蒙皮网格（携带骨骼索引/权重） */
    readonly isSkinned: boolean;
    /** 是否通过实例缓冲扩展（实例绑定为 true；几何体本身默认为 false） */
    readonly isInstanced: boolean;
    /** 是否携带切线数据（决定 USE_TANGENT 编译开关） */
    readonly hasTangents: boolean;
    /**
     * 是否携带每顶点颜色（与 `USE_VERTEX_COLOR` 编译开关对应）。
     * 语义：线性值，rgb 与材质 albedo 相乘；alpha 是否参与由材质开关决定。
     */
    readonly hasVertexColors: boolean;
    /** 是否携带每实例颜色（决定 USE_INSTANCE_COLOR 编译开关与实例布局 stride） */
    readonly hasInstanceColor: boolean;
    /**
     * 是否携带第二套 UV（glTF `TEXCOORD_1` / 顶点属性 `uv2`）。
     * 材质在 `hasUv2 === true` 时才可生成 `USE_UV2` 变体；否则相关贴图复用第一套 UV。
     */
    readonly hasUv2?: boolean;
    /** 每实例颜色的输入空间；省略按 SRGB 处理。 */
    readonly instanceColorSpace?: COLOR_SPACE;

    /** 顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致） */
    readonly vertexBuffers: VertexBuffer[];

    /** 索引缓冲信息；非索引几何体为 undefined */
    readonly indexBuffer?: Nullable<IndexInfo>;
    /** 索引数量；非索引几何体为 undefined */
    readonly indexCount?: number;
    /** 索引格式；非索引几何体为 undefined */
    readonly indexFormat?: GPUIndexFormat;

    /**
     * 可选的子网格 / 材质分段描述。
     *
     * @remarks
     * 未提供或为空数组时：保持单材质、整几何体一次绘制；
     * 非空时：每个子网格提供索引绘制区间与 `materialIndex`（映射组件材质数组）。
     * 仅索引几何体有效；范围校验与字段语义见 {@link GeometrySubMesh}。
     */
    readonly subMeshes?: ReadonlyArray<GeometrySubMesh>;

    /** 顶点布局签名，参与渲染管线缓存键 */
    getPipelineSignature(): string;

    /** 顶点缓冲布局（顺序与 gatherGPUBuffers() 一致） */
    getVertexBufferLayouts(): GPUVertexBufferLayout[];

    /** 把顶点 GPUBuffer 写入复用数组，返回有效槽位数量 */
    gatherGPUBuffers(out: Array<GPUBuffer | undefined>): number;
}
