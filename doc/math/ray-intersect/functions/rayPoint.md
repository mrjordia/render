[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayPoint

# Function: rayPoint()

> **rayPoint**(`ray`, `point`, `radius`): `number`

Defined in: [src/math/ray-intersect.ts:358](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L358)

射线 × 点（`Vector3` 便利版）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### point

[`Vector3`](../../vector3/classes/Vector3.md)

点

### radius

`number`

命中半径

## Returns

`number`

命中距离 `t`；未命中返回 -1
