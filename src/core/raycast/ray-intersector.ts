import type { Entity } from '../entity';
import type { AbstractGeometry } from '../../geometry/abstract-geometry';
import type { AbstractMaterial } from '../../material/abstract-material';
import type { GraphicComponent } from '../../graphic/graphic-component';
import type { Matrix44 } from '../../math/matrix44';
import type { Ray } from '../../math/ray';
import type { RayHit } from './ray-hit';
import type { RaycastOptions } from './raycast-options';

/**
 * 相交器解析所需的"目标描述"（组件 + 几何体 + 材质）。
 *
 * @remarks
 * 只用它来选相交器，不含任何实例 / 变换信息，因此可以按组件缓存解析结果。
 * @group 空间
 */
export interface IntersectTarget {
    /** 目标图形组件 */
    readonly component: GraphicComponent;
    /** 当前几何体（LOD 组件为当前级别；实例批为基础几何体） */
    readonly geometry: AbstractGeometry;
    /** 当前材质（相交器据此判断拓扑与视觉尺寸，如点大小） */
    readonly material: AbstractMaterial;
}

/**
 * 一次窄相位相交的上下文。
 *
 * @remarks
 * **由 `Raycaster` 复用**：同一实例会被连续覆写，相交器只能在本方法内读取，
 * 不得保存引用或跨调用比较。所有向量 / 矩阵都是"世界 → 模型"两侧的即时视图。
 *
 * 空间约定：
 *  - `ray`：**模型空间**射线。构造方式是把世界射线的起点与方向各自乘 `inverseMatrix`
 *    且**不归一化**，因此 `t` 与世界空间数值一致（可直接与世界距离比较）；
 *  - `worldRay`：原始世界空间射线（法线朝向、屏幕换算、世界命中点都基于它）；
 *  - 需要世界半径判定的图元（线 / 点 / billboard）应把顶点变换到世界空间后用 `worldRay` 判定；
 *  - 多材质网格：`geometry.subMeshes` 描述子网格索引范围；三角相交器按
 *    子网格范围（含 `baseVertex`）遍历并把命中的 `subMeshIndex` 写入 `out`；自定义相交器未提供时
 *    由 `Raycaster` 回退主材质（`materialIndex = 0`）。
 * @group 空间
 */
export interface RayIntersectContext {
    /** 模型空间射线（`t` 与世界一致） */
    ray: Ray;
    /** 世界空间射线 */
    worldRay: Ray;
    /** 命中的实体 */
    entity: Entity;
    /** 命中的图形组件 */
    component: GraphicComponent;
    /** 当前几何体快照 */
    geometry: AbstractGeometry;
    /** 当前材质 */
    material: AbstractMaterial;
    /** 该实例的世界矩阵（普通组件为实体世界矩阵；实例批为 `world × instanceMatrix`） */
    worldMatrix: Matrix44;
    /** `worldMatrix` 的逆（已由 `Raycaster` 校验可逆） */
    inverseMatrix: Matrix44;
    /** 实例下标（非实例为 `-1`） */
    instanceIndex: number;
    /** 当前已知最近命中距离，供相交器做提前退出 */
    nearest: number;
    /** 本次查询生效的选项（只读） */
    options: Readonly<RaycastOptions>;
}

/**
 * 图形图元的相交器（策略对象）。
 *
 * @remarks
 * 实现者只需关心"给定一条射线与一个图元集合，谁被命中"：
 * 实例枚举、LOD 快照选择、包围体粗筛、`pickable` 过滤都已由 `Raycaster` 完成。
 * `intersect` 必须**无状态副作用**（可持有自己的 scratch），并返回 `t` 或 `-1`。
 * @group 空间
 */
export interface RayIntersector {
    /** 相交器名称（用于调试与统计） */
    readonly name: string;
    /**
     * 执行窄相位判定。
     * @param ctx 相交上下文（只读）
     * @param out 命中记录：命中时写入 `point` / `distance` / `normal` / `primitiveIndex` / `subMeshIndex` 等
     * @returns 命中距离 `t`（>= 0）；未命中返回 `-1`
     */
    intersect(ctx: RayIntersectContext, out: RayHit): number;
}

/**
 * 相交器工厂：由 `IntersectorRegistry` 在解析阶段调用一次（结果按组件缓存）。
 * @param target 目标描述
 * @returns 相交器；返回 `null` 表示本层不做处理，交给后续解析层
 * @group 空间
 */
export type IntersectorFactory = (target: IntersectTarget) => RayIntersector | null;

/** 组件可通过该方法提供自己的相交器（结构类型探测，无需继承） */
export interface ComponentIntersectorProvider {
    /** @param raycaster 发起查询的实例（可用于共享上下文） */
    getIntersector(raycaster: unknown): RayIntersector | null;
}

/** 几何体可通过该方法声明自己的相交器（结构类型探测，无需继承） */
export interface GeometryIntersectorProvider {
    /** @param raycaster 发起查询的实例（可用于共享上下文） */
    getIntersector(raycaster: unknown): RayIntersector | null;
}
