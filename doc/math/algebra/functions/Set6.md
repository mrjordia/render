[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / Set6

# Function: Set6()

> **Set6**\<`T`\>(`out`, `v0`, `v1`, `v2`, `v3`, `v4`, `v5`): `T`

Defined in: [src/math/algebra.ts:1093](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/math/algebra.ts#L1093)

一次性设置六分量图元（[Aabb](../../aabb/classes/Aabb.md)）：`min(xyz)` + `max(xyz)`。

## Type Parameters

### T

`T` *extends* [`Aabb`](../../aabb/classes/Aabb.md)

## Parameters

### out

`T`

目标 AABB

### v0

`number`

最小 X

### v1

`number`

最小 Y

### v2

`number`

最小 Z

### v3

`number`

最大 X

### v4

`number`

最大 Y

### v5

`number`

最大 Z

## Returns

`T`

写入结果后的 `out`
