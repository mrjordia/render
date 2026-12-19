[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/ray-hit](../README.md) / RayHit

# Interface: RayHit

Defined in: [src/core/raycast/ray-hit.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L21)

一次射线命中的完整描述。

## Remarks

`point` 在创建时分配、可安全长期持有（`pick()` / `pickAll()` 返回的对象不会在后续查询中被复用）；
`normal` 仅在相交器能提供时存在（三角形网格与解析体），包围体兜底时为 `undefined`。

`approximate` 是可信度标记：为 `true` 表示命中位置并非几何级精确，来源包括
包围体兜底、蒙皮 bind-pose 姿态、morph 目标、GPU 粒子聚合包围球。

**多材质子网格**：`subMeshIndex?` 为命中的 `GeometrySubMesh` 下标；`materialIndex?` 为
解析后的组件材质槽位（越界已回退到 `0` 主材质）。包围体近似命中或自定义相交器未提供
子网格信息时：`subMeshIndex` 为 `undefined`、`materialIndex` 为 `0`。`primitiveIndex`
保持几何体内的全局图元序号语义，不随子网格范围重新从 0 计数。

## Properties

### approximate?

> `optional` **approximate?**: `boolean`

Defined in: [src/core/raycast/ray-hit.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L46)

近似命中（包围体兜底 / 蒙皮 bind-pose / morph / GPU 粒子聚合）

***

### component

> **component**: [`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)

Defined in: [src/core/raycast/ray-hit.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L25)

命中的图形组件

***

### data?

> `optional` **data?**: `unknown`

Defined in: [src/core/raycast/ray-hit.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L48)

相交器自定义负载（重心坐标、UV 等），生命周期同 `point`

***

### distance

> **distance**: `number`

Defined in: [src/core/raycast/ray-hit.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L27)

世界空间沿射线距离（同时是射线参数 `t`）

***

### entity

> **entity**: [`Entity`](../../../entity/classes/Entity.md)

Defined in: [src/core/raycast/ray-hit.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L23)

命中的实体

***

### instanceIndex?

> `optional` **instanceIndex?**: `number`

Defined in: [src/core/raycast/ray-hit.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L38)

实例下标。

实例批（`InstancedMeshComponent`）为批内实例序号；billboard 点（`PointsGeometry`）为点序号；
其余情况为 `undefined`。

***

### materialIndex?

> `optional` **materialIndex?**: `number`

Defined in: [src/core/raycast/ray-hit.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L44)

解析后的组件材质槽位（`materials` 下标；越界回退主材质时为 `0`）

***

### normal?

> `optional` **normal?**: [`Vector3`](../../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/raycast/ray-hit.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L31)

世界空间命中法线（朝向射线起点；仅几何级命中提供）

***

### point

> **point**: [`Vector3`](../../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/raycast/ray-hit.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L29)

世界空间命中点

***

### primitiveIndex?

> `optional` **primitiveIndex?**: `number`

Defined in: [src/core/raycast/ray-hit.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L40)

图元下标：三角序号 / 线段序号 / 顶点序号，含义由相交器定义

***

### subMeshIndex?

> `optional` **subMeshIndex?**: `number`

Defined in: [src/core/raycast/ray-hit.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L42)

命中的子网格下标（`geometry.subMeshes` 下标）；整几何体 / 近似 / 自定义未提供时为 `undefined`
