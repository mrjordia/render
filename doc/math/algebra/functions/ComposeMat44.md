[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / ComposeMat44

# Function: ComposeMat44()

> **ComposeMat44**(`scale`, `rotation`, `translation`, `out`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:170](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L170)

由「缩放 + 旋转四元数 + 平移」组合标准 TRS 4×4 变换矩阵。

## Parameters

### scale

[`Vector3`](../../vector3/classes/Vector3.md)

缩放

### rotation

[`Quaternion`](../../quaternion/classes/Quaternion.md)

旋转四元数

### translation

[`Vector3`](../../vector3/classes/Vector3.md)

平移

### out

[`Matrix44`](../../matrix44/classes/Matrix44.md)

输出 4×4 矩阵

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的 `out`
