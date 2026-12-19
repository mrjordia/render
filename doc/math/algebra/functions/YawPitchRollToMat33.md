[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / YawPitchRollToMat33

# Function: YawPitchRollToMat33()

> **YawPitchRollToMat33**(`yaw`, `pitch`, `roll`, `out`): [`Matrix33`](../../matrix33/classes/Matrix33.md)

Defined in: [src/math/algebra.ts:1435](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L1435)

由偏航/俯仰/横滚（欧拉角，弧度）构造 3×3 旋转矩阵。

## Parameters

### yaw

`number`

偏航角（绕 Y，弧度）

### pitch

`number`

俯仰角（绕 X，弧度）

### roll

`number`

横滚角（绕 Z，弧度）

### out

[`Matrix33`](../../matrix33/classes/Matrix33.md)

输出矩阵

## Returns

[`Matrix33`](../../matrix33/classes/Matrix33.md)

写入结果后的 `out`
