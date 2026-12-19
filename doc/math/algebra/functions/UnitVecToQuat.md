[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / UnitVecToQuat

# Function: UnitVecToQuat()

> **UnitVecToQuat**(`from`, `to`, `out`): [`Quaternion`](../../quaternion/classes/Quaternion.md)

Defined in: [src/math/algebra.ts:1366](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L1366)

由两个单位向量构造「把 `from` 旋转到 `to`」的四元数。

## Parameters

### from

[`Vector3`](../../vector3/classes/Vector3.md)

起始单位向量

### to

[`Vector3`](../../vector3/classes/Vector3.md)

目标单位向量

### out

[`Quaternion`](../../quaternion/classes/Quaternion.md)

输出四元数

## Returns

[`Quaternion`](../../quaternion/classes/Quaternion.md)

写入结果后的 `out`

## Remarks

自动处理平行/反平行两种退化情形（反平行时选取任一正交轴旋转 180°）。
