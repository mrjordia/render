[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / MakePerspective

# Function: MakePerspective()

> **MakePerspective**(`fov`, `aspect`, `near`, `far`, `out`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:861](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L861)

构建透视投影矩阵（列主序）。

## Parameters

### fov

`number`

垂直视场角（弧度）

### aspect

`number`

宽高比（宽 / 高）

### near

`number`

近裁剪面距离

### far

`number`

远裁剪面距离

### out

[`Matrix44`](../../matrix44/classes/Matrix44.md)

输出投影矩阵

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的 `out`
