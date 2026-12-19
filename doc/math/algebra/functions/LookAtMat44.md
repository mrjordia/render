[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / LookAtMat44

# Function: LookAtMat44()

> **LookAtMat44**(`eye`, `target`, `up`, `out`): [`Matrix44`](../../matrix44/classes/Matrix44.md)

Defined in: [src/math/algebra.ts:635](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/math/algebra.ts#L635)

构建视图矩阵（相机位于 `eye`，看向 `target`，`up` 为上方向）。

## Parameters

### eye

[`Vector3`](../../vector3/classes/Vector3.md)

相机位置

### target

[`Vector3`](../../vector3/classes/Vector3.md)

注视点

### up

[`Vector3`](../../vector3/classes/Vector3.md)

上方向（应归一化）

### out

[`Matrix44`](../../matrix44/classes/Matrix44.md)

输出视图矩阵

## Returns

[`Matrix44`](../../matrix44/classes/Matrix44.md)

写入结果后的 `out`
