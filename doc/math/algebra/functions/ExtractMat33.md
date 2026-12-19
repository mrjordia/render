[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / ExtractMat33

# Function: ExtractMat33()

> **ExtractMat33**(`mat44`, `out`): [`Matrix33`](../../matrix33/classes/Matrix33.md)

Defined in: [src/math/algebra.ts:378](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/algebra.ts#L378)

从 4×4 矩阵提取左上角 3×3 线性部分。

## Parameters

### mat44

[`Matrix44`](../../matrix44/classes/Matrix44.md)

源 4×4 矩阵

### out

[`Matrix33`](../../matrix33/classes/Matrix33.md)

输出 3×3 矩阵

## Returns

[`Matrix33`](../../matrix33/classes/Matrix33.md)

写入结果后的 `out`
