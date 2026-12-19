[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / TransformSphereByMat44

# Function: TransformSphereByMat44()

> **TransformSphereByMat44**(`sphere`, `mat44`, `out`): `number`

Defined in: [src/math/algebra.ts:1266](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L1266)

用 4×4 矩阵变换包围球（球心按点变换，半径按最大轴缩放）。

## Parameters

### sphere

[`Sphere`](../../sphere/classes/Sphere.md)

源球

### mat44

[`Matrix44`](../../matrix44/classes/Matrix44.md)

变换矩阵

### out

[`Sphere`](../../sphere/classes/Sphere.md)

输出球

## Returns

`number`

用于半径缩放的「最大轴缩放因子」
