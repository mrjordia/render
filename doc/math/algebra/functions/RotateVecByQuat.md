[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / RotateVecByQuat

# Function: RotateVecByQuat()

> **RotateVecByQuat**(`v`, `q`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:1002](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L1002)

用四元数旋转三维向量。

## Parameters

### v

[`Vector3`](../../vector3/classes/Vector3.md)

源向量

### q

[`Quaternion`](../../quaternion/classes/Quaternion.md)

旋转四元数（应为单位四元数）

### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出

## Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入结果后的 `out`
