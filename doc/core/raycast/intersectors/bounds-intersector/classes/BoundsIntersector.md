[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [core/raycast/intersectors/bounds-intersector](../README.md) / BoundsIntersector

# Class: BoundsIntersector

Defined in: [src/core/raycast/intersectors/bounds-intersector.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/bounds-intersector.ts#L15)

包围体兜底相交器。

## Remarks

当解析链没有任何明确相交器时使用（自定义几何体 / 未知拓扑 / GPU 粒子等）：
只做世界包围球判定，并把命中标记为 `approximate = true`——"永远有结果，但如实标注"。

## Implements

- [`RayIntersector`](../../../ray-intersector/interfaces/RayIntersector.md)

## Constructors

### Constructor

> **new BoundsIntersector**(): `BoundsIntersector`

#### Returns

`BoundsIntersector`

## Properties

### name

> `readonly` **name**: `"bounds"` = `'bounds'`

Defined in: [src/core/raycast/intersectors/bounds-intersector.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/bounds-intersector.ts#L17)

相交器名称（用于调试与统计）

#### Implementation of

[`RayIntersector`](../../../ray-intersector/interfaces/RayIntersector.md).[`name`](../../../ray-intersector/interfaces/RayIntersector.md#name)

## Methods

### intersect()

> **intersect**(`ctx`, `out`): `number`

Defined in: [src/core/raycast/intersectors/bounds-intersector.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/bounds-intersector.ts#L21)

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
