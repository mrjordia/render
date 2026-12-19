[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [core/raycast/intersectors/intersect-utils](../README.md) / resolveHitRadius

# Function: resolveHitRadius()

> **resolveHitRadius**(`ctx`, `explicit`, `worldX`, `worldY`, `worldZ`, `fallback`): `number`

Defined in: [src/core/raycast/intersectors/intersect-utils.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/intersect-utils.ts#L61)

解析世界单位的命中半径。

## Parameters

### ctx

[`RayIntersectContext`](../../../ray-intersector/interfaces/RayIntersectContext.md)

相交上下文

### explicit

`number` \| `undefined`

选项中的显式半径（`lineRadius` / `pointRadius`）

### worldX

`number`

图元参考点世界 X

### worldY

`number`

图元参考点世界 Y

### worldZ

`number`

图元参考点世界 Z

### fallback

`number`

无屏幕上下文时的世界单位半径

## Returns

`number`

命中半径（世界单位）

## Remarks

优先级：显式选项 > 屏幕空间换算（按到射线起点的距离取 `worldPerPixelAt`）> 世界单位兜底值。
屏幕空间换算用射线起点（相机近平面上的点）到图元的距离近似"视图深度"，误差不超过近平面距离。
