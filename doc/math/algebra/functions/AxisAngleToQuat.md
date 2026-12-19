[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / AxisAngleToQuat

# Function: AxisAngleToQuat()

> **AxisAngleToQuat**(`normalizedAxis`, `angle`, `out`): [`Quaternion`](../../quaternion/classes/Quaternion.md)

Defined in: [src/math/algebra.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L101)

轴角转四元数。

## Parameters

### normalizedAxis

[`Vector3`](../../vector3/classes/Vector3.md)

旋转轴（必须已归一化）

### angle

`number`

旋转角（弧度）

### out

[`Quaternion`](../../quaternion/classes/Quaternion.md)

输出四元数

## Returns

[`Quaternion`](../../quaternion/classes/Quaternion.md)

写入结果后的 `out`
