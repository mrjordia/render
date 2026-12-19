[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / QuatToMat33

# Function: QuatToMat33()

> **QuatToMat33**(`q`, `out`): [`Matrix33`](../../matrix33/classes/Matrix33.md)

Defined in: [src/math/algebra.ts:965](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L965)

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
