[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / DecomposeMat44

# Function: DecomposeMat44()

> **DecomposeMat44**(`mat44`, `outScale`, `outRotation`, `outTranslation`): `void`

Defined in: [src/math/algebra.ts:254](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/math/algebra.ts#L254)

分解 4×4 变换矩阵为「缩放 / 旋转 / 平移」。

## Parameters

### mat44

[`Matrix44`](../../matrix44/classes/Matrix44.md)

源矩阵

### outScale

[`Vector3`](../../vector3/classes/Vector3.md)

输出缩放

### outRotation

[`Quaternion`](../../quaternion/classes/Quaternion.md)

输出旋转四元数

### outTranslation

[`Vector3`](../../vector3/classes/Vector3.md)

输出平移

## Returns

`void`
