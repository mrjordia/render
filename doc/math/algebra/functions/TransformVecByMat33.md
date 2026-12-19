[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / TransformVecByMat33

# Function: TransformVecByMat33()

> **TransformVecByMat33**(`v`, `m`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:1248](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L1248)

用 3×3 矩阵线性变换三维向量（不含平移）。

## Parameters

### v

[`Vector3`](../../vector3/classes/Vector3.md)

源向量

### m

[`Matrix33`](../../matrix33/classes/Matrix33.md)

3×3 矩阵

### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出

## Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入结果后的 `out`
