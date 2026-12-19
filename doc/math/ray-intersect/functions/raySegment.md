[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / raySegment

# Function: raySegment()

> **raySegment**(`ray`, `a`, `b`, `radius`): `number`

Defined in: [src/math/ray-intersect.ts:328](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L328)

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
