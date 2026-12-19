[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / Set16

# Function: Set16()

> **Set16**(`out`, `c0r0`, `c0r1`, `c0r2`, `c0r3`, `c1r0`, `c1r1`, `c1r2`, `c1r3`, `c2r0`, `c2r1`, `c2r2`, `c2r3`, `c3r0`, `c3r1`, `c3r2`, `c3r3`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:1148](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/algebra.ts#L1148)

一次性设置 4×4 矩阵的 16 个分量（参数按列主序：`c{列}r{行}`，即 `c0r0..c0r3, c1r0..c3r3`）。

## Parameters

### out

[`Matrix44`](../../matrix44/classes/Matrix44.md)

目标矩阵

### c0r0

`number`

第 0 列第 0 行

### c0r1

`number`

第 0 列第 1 行

### c0r2

`number`

第 0 列第 2 行

### c0r3

`number`

第 0 列第 3 行

### c1r0

`number`

第 1 列第 0 行

### c1r1

`number`

第 1 列第 1 行

### c1r2

`number`

第 1 列第 2 行

### c1r3

`number`

第 1 列第 3 行

### c2r0

`number`

第 2 列第 0 行

### c2r1

`number`

第 2 列第 1 行

### c2r2

`number`

第 2 列第 2 行

### c2r3

`number`

第 2 列第 3 行

### c3r0

`number`

第 3 列第 0 行

### c3r1

`number`

第 3 列第 1 行

### c3r2

`number`

第 3 列第 2 行

### c3r3

`number`

第 3 列第 3 行

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的 `out`
