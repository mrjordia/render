[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / QuatToMat33

# Function: QuatToMat33()

> **QuatToMat33**(`q`, `out`): [`Matrix33`](../../matrix33/classes/Matrix33.md)

Defined in: [src/math/algebra.ts:965](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/math/algebra.ts#L965)

四元数转 3×3 旋转矩阵。

## Parameters

### q

[`Quaternion`](../../quaternion/classes/Quaternion.md)

源四元数（应为单位四元数）

### out

[`Matrix33`](../../matrix33/classes/Matrix33.md)

输出 3×3 矩阵

## Returns

[`Matrix33`](../../matrix33/classes/Matrix33.md)

写入结果后的 `out`
