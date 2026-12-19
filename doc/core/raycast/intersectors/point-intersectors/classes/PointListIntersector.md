[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [core/raycast/intersectors/point-intersectors](../README.md) / PointListIntersector

# Class: PointListIntersector

Defined in: [src/core/raycast/intersectors/point-intersectors.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/point-intersectors.ts#L20)

`POINT_LIST` 相交器：把每个顶点当作半径可配的球判定。

## Remarks

原始点（`BasePointsGeometry`）没有逐顶点尺寸属性，命中半径取选项或屏幕换算；
顶点变换到世界空间，保证非均匀缩放下半径仍是世界单位。

## Implements

- [`RayIntersector`](../../../ray-intersector/interfaces/RayIntersector.md)

## Constructors

### Constructor

> **new PointListIntersector**(): `PointListIntersector`

#### Returns

`PointListIntersector`

## Properties

### name

> `readonly` **name**: `"point-list"` = `'point-list'`

Defined in: [src/core/raycast/intersectors/point-intersectors.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/point-intersectors.ts#L22)

相交器名称（用于调试与统计）

#### Implementation of

[`RayIntersector`](../../../ray-intersector/interfaces/RayIntersector.md).[`name`](../../../ray-intersector/interfaces/RayIntersector.md#name)

## Methods

### intersect()

> **intersect**(`ctx`, `out`): `number`

Defined in: [src/core/raycast/intersectors/point-intersectors.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/point-intersectors.ts#L26)

执行窄相位判定。

#### Parameters

##### ctx

[`RayIntersectContext`](../../../ray-intersector/interfaces/RayIntersectContext.md)

相交上下文（只读）

##### out

[`RayHit`](../../../ray-hit/interfaces/RayHit.md)

命中记录：命中时写入 `point` / `distance` / `normal` / `primitiveIndex` / `subMeshIndex` 等

#### Returns

`number`

命中距离 `t`（>= 0）；未命中返回 `-1`

#### Implementation of

[`RayIntersector`](../../../ray-intersector/interfaces/RayIntersector.md).[`intersect`](../../../ray-intersector/interfaces/RayIntersector.md#intersect)
