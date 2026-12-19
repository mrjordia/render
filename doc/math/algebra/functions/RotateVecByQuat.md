[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / RotateVecByQuat

# Function: RotateVecByQuat()

> **RotateVecByQuat**(`v`, `q`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:1002](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/math/algebra.ts#L1002)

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
