[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / InvertMat44

# Function: InvertMat44()

> **InvertMat44**(`target`, `out`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:540](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L540)

通用 4×4 矩阵求逆（行列式接近 0 时返回单位阵并打印错误）。

## Parameters

### target

[`Matrix44`](../../matrix44/classes/Matrix44.md)

源矩阵

### out

[`Matrix44`](../../matrix44/classes/Matrix44.md)

输出逆矩阵

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的 `out`
