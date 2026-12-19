[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / InvertAffine

# Function: InvertAffine()

> **InvertAffine**(`target`, `out`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:507](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/algebra.ts#L507)

仿射 4×4 矩阵求逆（假定由「旋转/缩放 + 平移」构成、最后一行无透视项）。

## Parameters

### target

[`Matrix44`](../../matrix44/classes/Matrix44.md)

源仿射矩阵

### out

[`Matrix44`](../../matrix44/classes/Matrix44.md)

输出逆矩阵

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的 `out`

## Remarks

比通用 [InvertMat44](InvertMat44.md) 更快，但仅对仿射矩阵正确。
