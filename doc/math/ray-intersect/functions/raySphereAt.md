[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / raySphereAt

# Function: raySphereAt()

> **raySphereAt**(`ray`, `centerX`, `centerY`, `centerZ`, `radius`): `number`

Defined in: [src/math/ray-intersect.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L32)

射线 × 球（几何解法）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### centerX

`number`

球心 X

### centerY

`number`

球心 Y

### centerZ

`number`

球心 Z

### radius

`number`

半径

## Returns

`number`

命中距离 `t`；未命中（零方向 / 背向 / 超出 `tMin..tMax`）返回 -1

## Remarks

设 `oc = origin - center`、`a = |direction|²`、`b = oc · direction`、
`c = oc · oc - radius²`，解 `a·t² + 2b·t + c = 0`：
先取近交点 `(-b - √(b² - a·c)) / a`，越界（超出 `tMin / tMax`）再取远交点。
除以 `a` 使该函数对**非单位方向**（如模型空间变换后的射线）同样成立；
`a = 1` 时退化为教科书形式 `b² - c`。
