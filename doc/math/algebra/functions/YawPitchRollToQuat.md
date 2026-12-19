[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / YawPitchRollToQuat

# Function: YawPitchRollToQuat()

> **YawPitchRollToQuat**(`pitch`, `yaw`, `roll`, `out`): [`Quaternion`](../../quaternion/classes/Quaternion.md)

Defined in: [src/math/algebra.ts:1406](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L1406)

由偏航/俯仰/横滚（欧拉角，弧度）构造四元数。

## Parameters

### pitch

`number`

俯仰角（绕 X，弧度）

### yaw

`number`

偏航角（绕 Y，弧度）

### roll

`number`

横滚角（绕 Z，弧度）

### out

[`Quaternion`](../../quaternion/classes/Quaternion.md)

输出四元数

## Returns

[`Quaternion`](../../quaternion/classes/Quaternion.md)

写入结果后的 `out`
