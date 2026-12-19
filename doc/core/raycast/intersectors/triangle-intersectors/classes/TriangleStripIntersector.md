[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [core/raycast/intersectors/triangle-intersectors](../README.md) / TriangleStripIntersector

# Class: TriangleStripIntersector

Defined in: [src/core/raycast/intersectors/triangle-intersectors.ts:184](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/triangle-intersectors.ts#L184)

`TRIANGLE_STRIP` 相交器：索引 `(i, i+1, i+2)` 构成第 `i` 个三角形。

## Remarks

三角带相邻三角形的绕序相反，但本判定是**双面**的（Möller–Trumbore 不做符号剔除），
因此无需为奇数三角形翻转顶点顺序。

## Extends

- `TriangleIntersectorBase`

## Constructors

### Constructor

> **new TriangleStripIntersector**(): `TriangleStripIntersector`

#### Returns

`TriangleStripIntersector`

#### Inherited from

`TriangleIntersectorBase.constructor`

## Properties

### name

> `readonly` **name**: `"triangle-strip"` = `'triangle-strip'`

Defined in: [src/core/raycast/intersectors/triangle-intersectors.ts:185](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/triangle-intersectors.ts#L185)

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
