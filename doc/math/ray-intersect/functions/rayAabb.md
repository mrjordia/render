[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayAabb

# Function: rayAabb()

> **rayAabb**(`ray`, `min`, `max`): `number`

Defined in: [src/math/ray-intersect.ts:142](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L142)

射线 × AABB（`Vector3` 便利版）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### min

[`Vector3`](../../vector3/classes/Vector3.md)

AABB 最小角点

### max

[`Vector3`](../../vector3/classes/Vector3.md)

AABB 最大角点

## Returns

`number`

命中距离 `t`；未命中返回 -1
