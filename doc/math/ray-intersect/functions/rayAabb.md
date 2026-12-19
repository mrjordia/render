[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayAabb

# Function: rayAabb()

> **rayAabb**(`ray`, `min`, `max`): `number`

Defined in: [src/math/ray-intersect.ts:142](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/ray-intersect.ts#L142)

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
