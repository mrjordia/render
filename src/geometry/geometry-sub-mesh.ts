import type { Sphere } from '../math/sphere';
import type { Aabb } from '../math/aabb';

/**
 * 几何体子网格（材质分段）描述。
 *
 * @remarks
 * 用于支持“一个几何体 + 多个材质”：几何体共享同一套顶点 / 索引缓冲，`subMeshes` 将索引缓冲
 * 划分为若干绘制区间，每个区间通过 `materialIndex` 映射到使用该几何体的组件材质数组
 * （`GraphicComponent.materials`）。
 *
 * 契约：
 * - 仅索引几何体支持（`RenderableGeometry.indexBuffer` 存在且索引数量 > 0）；非索引几何体设置
 *   `subMeshes` 会被忽略并告警；
 * - `firstIndex` / `indexCount` 均为**索引元素下标**（不是字节偏移）；`baseVertex` 会直接传给
 *   `drawIndexed` 的 `baseVertex`；
 * - 所有范围必须位于几何体索引数量内且 `indexCount > 0`；允许区间重叠（按子网格顺序绘制），
 *   常见多材质场景应为不重叠的材质分段；
 * - 几何体层只校验范围；`indexCount` 仍需与使用材质的拓扑匹配（例如三角列表通常为 3 的倍数）；
 * - 未设置或空数组时保持既有“整几何体一次绘制”语义；
 * - `materialIndex` 对应组件材质数组下标；越界时由组件层回退主材质 `materials[0]` 并告警；
 * - 子网格不改变顶点布局，不进入 `getPipelineSignature()` / 管线缓存键，多个子网格可复用同一材质管线；
 * - `passMaterials` 维持整几何体额外绘制趟语义，不按 `subMeshes` 拆分；
 * - `boundingSphere` / `aabb` 为可选预留字段，当前渲染仍使用几何体整体包围体。
 * @group 几何
 */
export interface GeometrySubMesh {
    /** 对应 `GraphicComponent.materials` 的材质槽下标（非负整数） */
    readonly materialIndex: number;
    /** 索引缓冲起始索引（元素下标，非负整数） */
    readonly firstIndex: number;
    /** 本子网格使用的索引数量（正整数） */
    readonly indexCount: number;
    /** WebGPU `drawIndexed` 的 `baseVertex`，默认 0；可为负整数，但需保证最终顶点索引有效 */
    readonly baseVertex?: number;
    /** 可选：调试名称 */
    readonly name?: string;
    /** 可选：本地模型空间包围球（预留给逐子网格剔除 / 拾取加速） */
    readonly boundingSphere?: Sphere;
    /** 可选：本地模型空间 AABB（预留给逐子网格剔除 / 阴影范围优化） */
    readonly aabb?: Aabb;
}
