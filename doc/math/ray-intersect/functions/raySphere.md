[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/ray-intersect](../README.md) / raySphere

# Function: raySphere()

> **raySphere**(`ray`, `center`, `radius`): `number`

Defined in: [src/math/ray-intersect.ts:72](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/ray-intersect.ts#L72)

射线 × 球（`Vector3` 便利版）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### center

[`Vector3`](../../vector3/classes/Vector3.md)

球心

### radius

`number`

半径

## Returns

`number`

命中距离 `t`；未命中返回 -1
