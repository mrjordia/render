import { RenderableGeometry } from '../../geometry/renderable-geometry';
import { AbstractMaterial } from '../../material/abstract-material';
import { Matrix44 } from '../../math/matrix44';
import { ObjectData } from './object-data';

/**
 * 一次绘制的描述（`RenderSystem` 产出 → `RenderCommandQueue` 消费）。
 *
 * 排序口径以队列为准，见 `RenderCommandQueue._compareDrawCommands`：
 * `renderingGroupId` → 混合桶 → `sortOrder` → `viewZ`。
 *
 * 这里**不预计算 `sortKey`**：队列从不读取它（历史遗留死路径），
 * 而每个渲染项每帧构造一个 `bigint` 纯属分配开销。
 *
 * **多材质子网格契约**
 * - 存在 `subMeshes` 的索引几何体按每个子网格产出一条主 `RenderItem`，附带 `subMeshIndex` 与
 *   `drawRange`（`{ firstIndex; indexCount; baseVertex }`）；存在 `drawRange` 时仅提交该子网格的
 *   索引范围，缺省时保持整几何体绘制；
 * - `geometry` 仍指向完整 `RenderableGeometry`（管线布局 / 能力校验不变）；同一组件的多个子网格
 *   共享 `objectData` / `worldMatrix` / `viewZ`；
 * - `passMaterials` 仍覆盖整几何体，不按子网格拆分（对应 RenderItem 不带 `subMeshIndex` / `drawRange`）；
 * - 排序在现有 `renderingGroupId → blend → sortOrder → viewZ` 后追加 `subMeshIndex` 稳定 tie-breaker。
 * @group 系统
 */
export interface RenderItem {
    /** 可渲染几何体。 */
    geometry: RenderableGeometry;
    /** 材质（子网格绘制项为解析后的对应材质）。 */
    material: AbstractMaterial;
    /** 世界矩阵。 */
    worldMatrix: Matrix44;
    /** 视图空间 Z（用于透明排序）。 */
    viewZ: number;
    /** 绘制顺序 = 组件 renderOrder + 材质 renderOrder（排序首关键字）。 */
    sortOrder: number;
    /** 渲染组 id（用于分组渲染）。 */
    renderingGroupId?: number;
    /** 对象的绑定数据（变换 UBO / BindGroup 等）。 */
    objectData: ObjectData;
    /** 命中的子网格下标（`geometry.subMeshes` 下标；整几何体绘制时省略）。 */
    subMeshIndex?: number;
    /** 子网格索引绘制范围；省略时绘制整几何体。 */
    drawRange?: {
        readonly firstIndex: number;
        readonly indexCount: number;
        readonly baseVertex: number;
    };
}