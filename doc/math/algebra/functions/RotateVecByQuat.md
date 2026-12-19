[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / RotateVecByQuat

# Function: RotateVecByQuat()

> **RotateVecByQuat**(`v`, `q`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:1002](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L1002)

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
