[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [core/raycast/intersectors/triangle-intersectors](../README.md) / TriangleListIntersector

# Class: TriangleListIntersector

Defined in: [src/core/raycast/intersectors/triangle-intersectors.ts:171](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/triangle-intersectors.ts#L171)

`TRIANGLE_LIST` 相交器：每 3 个索引（或顶点）构成一个三角形。

## Extends

- `TriangleIntersectorBase`

## Constructors

### Constructor

> **new TriangleListIntersector**(): `TriangleListIntersector`

#### Returns

`TriangleListIntersector`

#### Inherited from

`TriangleIntersectorBase.constructor`

## Properties

### name

> `readonly` **name**: `"triangle-list"` = `'triangle-list'`

Defined in: [src/core/raycast/intersectors/triangle-intersectors.ts:172](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/triangle-intersectors.ts#L172)

#### Overrides

`TriangleIntersectorBase.name`

## Methods

### intersect()

> **intersect**(`ctx`, `out`): `number`

Defined in: [src/core/raycast/intersectors/triangle-intersectors.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/triangle-intersectors.ts#L39)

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

#### Inherited from

`TriangleIntersectorBase.intersect`
