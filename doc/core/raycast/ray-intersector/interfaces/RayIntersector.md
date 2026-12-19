[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/ray-intersector](../README.md) / RayIntersector

# Interface: RayIntersector

Defined in: [src/core/raycast/ray-intersector.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L77)

图形图元的相交器（策略对象）。

## Remarks

实现者只需关心"给定一条射线与一个图元集合，谁被命中"：
实例枚举、LOD 快照选择、包围体粗筛、`pickable` 过滤都已由 `Raycaster` 完成。
`intersect` 必须**无状态副作用**（可持有自己的 scratch），并返回 `t` 或 `-1`。

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/core/raycast/ray-intersector.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L79)

相交器名称（用于调试与统计）

## Methods

### intersect()

> **intersect**(`ctx`, `out`): `number`

Defined in: [src/core/raycast/ray-intersector.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L86)

执行窄相位判定。

#### Parameters

##### ctx

[`RayIntersectContext`](RayIntersectContext.md)

相交上下文（只读）

##### out

[`RayHit`](../../ray-hit/interfaces/RayHit.md)

命中记录：命中时写入 `point` / `distance` / `normal` / `primitiveIndex` / `subMeshIndex` 等

#### Returns

`number`

命中距离 `t`（>= 0）；未命中返回 `-1`
