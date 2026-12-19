[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayAabbRange

# Function: rayAabbRange()

> **rayAabbRange**(`ray`, `minX`, `minY`, `minZ`, `maxX`, `maxY`, `maxZ`): `number`

Defined in: [src/math/ray-intersect.ts:95](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L95)

射线 × AABB（slab 法）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### minX

`number`

AABB 最小 X

### minY

`number`

AABB 最小 Y

### minZ

`number`

AABB 最小 Z

### maxX

`number`

AABB 最大 X

### maxY

`number`

AABB 最大 Y

### maxZ

`number`

AABB 最大 Z

## Returns

`number`

命中距离 `t`（进入包围盒的距离，起点在盒内时为 `ray.tMin`）；未命中返回 -1

## Remarks

刻意**不对 `1/0` 做分支**：`Infinity` 参与 `min/max` 时结果依然正确（标准做法），
分支反而更容易写错轴方向。非单位方向同样成立（`t` 的尺度随方向一起变化）。

返回值语义是**入射距离**（可作为"命中距离下界"，直接用于候选排序与提前终止）：
起点已在盒内时退回 `ray.tMin`（默认 0），而**不是**出射距离。
