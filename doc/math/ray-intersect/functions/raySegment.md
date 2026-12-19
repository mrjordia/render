[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/ray-intersect](../README.md) / raySegment

# Function: raySegment()

> **raySegment**(`ray`, `a`, `b`, `radius`): `number`

Defined in: [src/math/ray-intersect.ts:328](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/ray-intersect.ts#L328)

射线 × 线段（`Vector3` 便利版）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### a

[`Vector3`](../../vector3/classes/Vector3.md)

线段起点

### b

[`Vector3`](../../vector3/classes/Vector3.md)

线段终点

### radius

`number`

命中半径

## Returns

`number`

命中距离 `t`；未命中返回 -1
