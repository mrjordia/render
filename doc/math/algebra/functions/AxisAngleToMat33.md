[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / AxisAngleToMat33

# Function: AxisAngleToMat33()

> **AxisAngleToMat33**(`axis`, `angle`, `out`): [`Matrix33`](../../matrix33/classes/Matrix33.md)

Defined in: [src/math/algebra.ts:122](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L122)

轴角转 3×3 旋转矩阵。

## Parameters

### axis

[`Vector3`](../../vector3/classes/Vector3.md)

旋转轴（应归一化）

### angle

`number`

旋转角（弧度）

### out

[`Matrix33`](../../matrix33/classes/Matrix33.md)

输出矩阵

## Returns

[`Matrix33`](../../matrix33/classes/Matrix33.md)

写入结果后的 `out`
