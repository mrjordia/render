[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / raySegmentAt

# Function: raySegmentAt()

> **raySegmentAt**(`ray`, `ax`, `ay`, `az`, `bx`, `by`, `bz`, `radius`): `number`

Defined in: [src/math/ray-intersect.ts:255](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L255)

射线 × 线段（带半径的"最近距离"判据，用于线框 / 细管的拾取）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### ax

`number`

线段起点 X

### ay

`number`

线段起点 Y

### az

`number`

线段起点 Z

### bx

`number`

线段终点 X

### by

`number`

线段终点 Y

### bz

`number`

线段终点 Z

### radius

`number`

命中半径（`0` 表示要求精确落在线上）

## Returns

`number`

命中距离 `t`；未命中返回 -1

## Remarks

把线段视为半径 `radius` 的胶囊，但其**命中位置取最近点**而非入口点：
求解射线与线段之间的最近点，当最近距离 ≤ `radius` 时视为命中，
返回**最近点所在的射线参数 `t`**。

与严格胶囊求交的差别仅在命中位置——真正的入口 `t` 更小，
差值不超过 `radius`（沿射线方向），对像素级拾取可忽略；
换来的是无需解分段二次方程，且不会因 `radius` 极小产生病态根。

求解步骤：
1. 由两个二次型法方程得到无约束 `(t, s)`，`s` 先截断到 `[0, 1]` 并回代求 `t`；
2. 把 `t` 截断到 `[tMin, tMax]`（距离随 `t` 单调，越界时端点最优）；
3. 固定 `t` 反解最优 `s`（同样截断到 `[0, 1]`），计算该点的距离并比较 `radius`。

退化线段（`a == b`）等价于点，转为 [rayPointAt](rayPointAt.md)；
方向与线段平行时沿射线距离恒定，取"到线段起点最近"的参数。
