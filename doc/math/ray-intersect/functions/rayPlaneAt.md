[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayPlaneAt

# Function: rayPlaneAt()

> **rayPlaneAt**(`ray`, `normalX`, `normalY`, `normalZ`, `d`): `number`

Defined in: [src/math/ray-intersect.ts:377](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L377)

射线 × 平面（`normal · x + d = 0`，与 `math/plane` 的 `Plane` 同号约定）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### normalX

`number`

平面法线 X

### normalY

`number`

平面法线 Y

### normalZ

`number`

平面法线 Z

### d

`number`

平面常数项

## Returns

`number`

命中距离 `t`；未命中（平行 / 零向量 / 超出 `tMin..tMax`）返回 -1

## Remarks

代入射线得 `t = -(normal · origin + d) / (normal · direction)`。
`normal` **不要求归一化**：分子与分母同时按 `|normal|` 缩放，`t` 不变；
平行判定使用尺度无关判据 `cos²θ = (n·dir)² / (|n|²·|dir|²) ≤ 1e-16`。
