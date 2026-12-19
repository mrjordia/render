[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / ProjectVecOnVec

# Function: ProjectVecOnVec()

> **ProjectVecOnVec**(`v`, `target`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:939](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L939)

向量 `v` 在 `target` 方向上的投影分量（`target` 应归一化）。

## Parameters

### v

[`Vector3`](../../vector3/classes/Vector3.md)

源向量

### target

[`Vector3`](../../vector3/classes/Vector3.md)

目标方向（应归一化）

### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出

## Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入结果后的 `out`
