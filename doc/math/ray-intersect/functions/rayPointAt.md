[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayPointAt

# Function: rayPointAt()

> **rayPointAt**(`ray`, `x`, `y`, `z`, `radius`): `number`

Defined in: [src/math/ray-intersect.ts:346](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/ray-intersect.ts#L346)

射线 × 点（以 `radius` 为半径的球判据，用于点精灵 / 顶点拾取）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### x

`number`

点 X

### y

`number`

点 Y

### z

`number`

点 Z

### radius

`number`

命中半径

## Returns

`number`

命中距离 `t`；未命中返回 -1

## Remarks

语义上等价于 [raySphereAt](raySphereAt.md)；单独提供是为了让调用点表达意图，
并为将来"屏幕空间点尺寸"等特化留出替换位。
