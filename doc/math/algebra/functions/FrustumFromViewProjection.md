[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / FrustumFromViewProjection

# Function: FrustumFromViewProjection()

> **FrustumFromViewProjection**(`frustum`, `viewProj`): `void`

Defined in: [src/math/algebra.ts:398](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L398)

由 View-Projection 矩阵构建视锥的 6 个裁剪面。

## Parameters

### frustum

[`Frustum`](../../frustum/classes/Frustum.md)

输出视锥

### viewProj

[`Matrix44`](../../matrix44/classes/Matrix44.md)

View-Projection 矩阵

## Returns

`void`

## Remarks

采用 Gribb-Hartmann 提取法：由 MVP 的行/列线性组合得到 6 个（已归一化的）平面。
