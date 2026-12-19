[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / ProjectVecOnPlane

# Function: ProjectVecOnPlane()

> **ProjectVecOnPlane**(`v`, `planeNormal`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:952](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L952)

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
