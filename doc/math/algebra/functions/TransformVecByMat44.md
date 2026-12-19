[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / TransformVecByMat44

# Function: TransformVecByMat44()

> **TransformVecByMat44**(`v`, `m`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:1299](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/algebra.ts#L1299)

用 4×4 矩阵变换三维点（含平移，并做透视除法 `w`）。

## Parameters

### v

[`Vector3`](../../vector3/classes/Vector3.md)

源向量/点

### m

[`Matrix44`](../../matrix44/classes/Matrix44.md)

4×4 矩阵

### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出

## Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入结果后的 `out`
