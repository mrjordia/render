[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [core/raycast/intersectors/line-intersectors](../README.md) / LineStripIntersector

# Class: LineStripIntersector

Defined in: [src/core/raycast/intersectors/line-intersectors.ts:93](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/line-intersectors.ts#L93)

`LINE_STRIP` 相交器：相邻顶点 `(i, i+1)` 构成线段。

## Extends

- `SegmentIntersectorBase`

## Constructors

### Constructor

> **new LineStripIntersector**(): `LineStripIntersector`

#### Returns

`LineStripIntersector`

#### Inherited from

`SegmentIntersectorBase.constructor`

## Properties

### name

> `readonly` **name**: `"line-strip"` = `'line-strip'`

Defined in: [src/core/raycast/intersectors/line-intersectors.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/line-intersectors.ts#L94)

#### Overrides

`SegmentIntersectorBase.name`

## Methods

### intersect()

> **intersect**(`ctx`, `out`): `number`

Defined in: [src/core/raycast/intersectors/line-intersectors.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/line-intersectors.ts#L31)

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

`SegmentIntersectorBase.intersect`
