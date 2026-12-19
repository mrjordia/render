import type { Entity } from '../entity';
import type { GraphicComponent } from '../../graphic/graphic-component';
import { Vector3 } from '../../math/vector3';

/**
 * 一次射线命中的完整描述。
 *
 * @remarks
 * `point` 在创建时分配、可安全长期持有（`pick()` / `pickAll()` 返回的对象不会在后续查询中被复用）；
 * `normal` 仅在相交器能提供时存在（三角形网格与解析体），包围体兜底时为 `undefined`。
 *
 * `approximate` 是可信度标记：为 `true` 表示命中位置并非几何级精确，来源包括
 * 包围体兜底、蒙皮 bind-pose 姿态、morph 目标、GPU 粒子聚合包围球。
 *
 * **多材质子网格**：`subMeshIndex?` 为命中的 `GeometrySubMesh` 下标；`materialIndex?` 为
 * 解析后的组件材质槽位（越界已回退到 `0` 主材质）。包围体近似命中或自定义相交器未提供
 * 子网格信息时：`subMeshIndex` 为 `undefined`、`materialIndex` 为 `0`。`primitiveIndex`
 * 保持几何体内的全局图元序号语义，不随子网格范围重新从 0 计数。
 * @group 空间
 */
export interface RayHit {
    /** 命中的实体 */
    entity: Entity;
    /** 命中的图形组件 */
    component: GraphicComponent;
    /** 世界空间沿射线距离（同时是射线参数 `t`） */
    distance: number;
    /** 世界空间命中点 */
    point: Vector3;
    /** 世界空间命中法线（朝向射线起点；仅几何级命中提供） */
    normal?: Vector3;
    /**
     * 实例下标。
     *
     * 实例批（`InstancedMeshComponent`）为批内实例序号；billboard 点（`PointsGeometry`）为点序号；
     * 其余情况为 `undefined`。
     */
    instanceIndex?: number;
    /** 图元下标：三角序号 / 线段序号 / 顶点序号，含义由相交器定义 */
    primitiveIndex?: number;
    /** 命中的子网格下标（`geometry.subMeshes` 下标）；整几何体 / 近似 / 自定义未提供时为 `undefined` */
    subMeshIndex?: number;
    /** 解析后的组件材质槽位（`materials` 下标；越界回退主材质时为 `0`） */
    materialIndex?: number;
    /** 近似命中（包围体兜底 / 蒙皮 bind-pose / morph / GPU 粒子聚合） */
    approximate?: boolean;
    /** 相交器自定义负载（重心坐标、UV 等），生命周期同 `point` */
    data?: unknown;
}

/**
 * 创建一个空命中记录（`entity` / `component` 由调用方在写入前补齐）。
 *
 * @remarks
 * 主要供 `Raycaster` 内部与自定义相交器使用；外部通常只需读取 `pick()` 的返回值。
 * @returns 空的命中记录
 * @group 空间
 */
export function createRayHit(): RayHit {
    return {
        // 占位：所有对外返回的命中都会在写出前填好 entity / component
        entity: null as unknown as Entity,
        component: null as unknown as GraphicComponent,
        distance: -1,
        point: new Vector3(),
        materialIndex: 0,
    };
}

/**
 * 把命中记录逐字段复制到目标记录（`Vector3` 按值写入，不共享引用）。
 * @param source 源记录
 * @param target 目标记录
 * @returns 写入后的 `target`
 * @group 空间
 */
export function copyRayHit(source: RayHit, target: RayHit): RayHit {
    target.entity = source.entity;
    target.component = source.component;
    target.distance = source.distance;
    target.point.x = source.point.x;
    target.point.y = source.point.y;
    target.point.z = source.point.z;

    if (source.normal) {
        const normal = target.normal ?? new Vector3();
        normal.x = source.normal.x;
        normal.y = source.normal.y;
        normal.z = source.normal.z;
        target.normal = normal;
    } else {
        target.normal = undefined;
    }

    target.instanceIndex = source.instanceIndex;
    target.primitiveIndex = source.primitiveIndex;
    target.subMeshIndex = source.subMeshIndex;
    target.materialIndex = source.materialIndex ?? 0;
    target.approximate = source.approximate;
    target.data = source.data;
    return target;
}
