[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / ProjectVecOnPlane

# Function: ProjectVecOnPlane()

> **ProjectVecOnPlane**(`v`, `planeNormal`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:952](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L952)

向量 `v` 在平面上的投影（`planeNormal` 应归一化）。

## Parameters

### v

[`Vector3`](../../vector3/classes/Vector3.md)

源向量

### planeNormal

[`Vector3`](../../vector3/classes/Vector3.md)

平面法线（应归一化）

### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出

## Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入结果后的 `out`
