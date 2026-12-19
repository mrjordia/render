[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayTriangle

# Function: rayTriangle()

> **rayTriangle**(`ray`, `a`, `b`, `c`): `number`

Defined in: [src/math/ray-intersect.ts:221](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L221)

射线 × 三角形（`Vector3` 便利版）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### a

[`Vector3`](../../vector3/classes/Vector3.md)

顶点 A

### b

[`Vector3`](../../vector3/classes/Vector3.md)

顶点 B

### c

[`Vector3`](../../vector3/classes/Vector3.md)

顶点 C

## Returns

`number`

命中距离 `t`；未命中返回 -1
