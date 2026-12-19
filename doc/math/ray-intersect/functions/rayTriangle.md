[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayTriangle

# Function: rayTriangle()

> **rayTriangle**(`ray`, `a`, `b`, `c`): `number`

Defined in: [src/math/ray-intersect.ts:221](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/math/ray-intersect.ts#L221)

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
