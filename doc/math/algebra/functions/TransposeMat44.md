[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / TransposeMat44

# Function: TransposeMat44()

> **TransposeMat44**(`target`, `out?`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:1339](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L1339)

4×4 矩阵转置。

## Parameters

### target

[`Matrix44`](../../matrix44/classes/Matrix44.md)

源矩阵

### out?

[`Matrix44`](../../matrix44/classes/Matrix44.md)

输出矩阵；省略时原地写回 `target`

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的输出矩阵（省略 `out` 时为 `target`）
