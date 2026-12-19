[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / SlerpQuat

# Function: SlerpQuat()

> **SlerpQuat**(`q1`, `q2`, `t`, `out`): [`Quaternion`](../../quaternion/classes/Quaternion.md)

Defined in: [src/math/algebra.ts:1169](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L1169)

四元数球面线性插值（Slerp）。

## Parameters

### q1

[`Quaternion`](../../quaternion/classes/Quaternion.md)

起止四元数 a

### q2

[`Quaternion`](../../quaternion/classes/Quaternion.md)

目标四元数 b

### t

`number`

插值系数（通常 `[0, 1]`）

### out

[`Quaternion`](../../quaternion/classes/Quaternion.md)

输出

## Returns

[`Quaternion`](../../quaternion/classes/Quaternion.md)

写入结果后的 `out`

## Remarks

自动处理两个四元数方向相反（点积为负）的情形，并在近似共线时退化为线性插值。
