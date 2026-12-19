[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / Mat33ToQuat

# Function: Mat33ToQuat()

> **Mat33ToQuat**(`mat`, `out`): [`Quaternion`](../../quaternion/classes/Quaternion.md)

Defined in: [src/math/algebra.ts:799](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L799)

3×3 旋转矩阵转四元数（内部会归一化结果）。

## Parameters

### mat

[`Matrix33`](../../matrix33/classes/Matrix33.md)

源 3×3 旋转矩阵

### out

[`Quaternion`](../../quaternion/classes/Quaternion.md)

输出四元数

## Returns

[`Quaternion`](../../quaternion/classes/Quaternion.md)

写入结果后的 `out`
