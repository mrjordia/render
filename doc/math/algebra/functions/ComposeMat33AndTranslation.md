[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / ComposeMat33AndTranslation

# Function: ComposeMat33AndTranslation()

> **ComposeMat33AndTranslation**(`mat33`, `translation`, `out`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:148](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L148)

组合「3×3 线性变换 + 平移」为 4×4 矩阵。

## Parameters

### mat33

[`Matrix33`](../../matrix33/classes/Matrix33.md)

3×3 线性部分（旋转/缩放）

### translation

[`Vector3`](../../vector3/classes/Vector3.md)

平移向量

### out

[`Matrix44`](../../matrix44/classes/Matrix44.md)

输出 4×4 矩阵

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的 `out`
