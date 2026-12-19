[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / MakeOrtho

# Function: MakeOrtho()

> **MakeOrtho**(`left`, `right`, `bottom`, `top`, `near`, `far`, `out`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:886](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L886)

构建正交投影矩阵（列主序）。

## Parameters

### left

`number`

左边界

### right

`number`

右边界

### bottom

`number`

下边界

### top

`number`

上边界

### near

`number`

近裁剪面距离

### far

`number`

远裁剪面距离

### out

[`Matrix44`](../../matrix44/classes/Matrix44.md)

输出投影矩阵

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的 `out`
