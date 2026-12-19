[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/ray-intersector](../README.md) / RayIntersectContext

# Interface: RayIntersectContext

Defined in: [src/core/raycast/ray-intersector.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L43)

一次窄相位相交的上下文。

## Remarks

**由 `Raycaster` 复用**：同一实例会被连续覆写，相交器只能在本方法内读取，
不得保存引用或跨调用比较。所有向量 / 矩阵都是"世界 → 模型"两侧的即时视图。

空间约定：
 - `ray`：**模型空间**射线。构造方式是把世界射线的起点与方向各自乘 `inverseMatrix`
   且**不归一化**，因此 `t` 与世界空间数值一致（可直接与世界距离比较）；
 - `worldRay`：原始世界空间射线（法线朝向、屏幕换算、世界命中点都基于它）；
 - 需要世界半径判定的图元（线 / 点 / billboard）应把顶点变换到世界空间后用 `worldRay` 判定；
 - 多材质网格：`geometry.subMeshes` 描述子网格索引范围；三角相交器按
   子网格范围（含 `baseVertex`）遍历并把命中的 `subMeshIndex` 写入 `out`；自定义相交器未提供时
   由 `Raycaster` 回退主材质（`materialIndex = 0`）。

## Properties

### component

> **component**: [`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)

Defined in: [src/core/raycast/ray-intersector.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L51)

命中的图形组件

***

### entity

> **entity**: [`Entity`](../../../entity/classes/Entity.md)

Defined in: [src/core/raycast/ray-intersector.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L49)

命中的实体

***

### geometry

> **geometry**: [`AbstractGeometry`](../../../../geometry/abstract-geometry/classes/AbstractGeometry.md)

Defined in: [src/core/raycast/ray-intersector.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L53)

当前几何体快照

***

### instanceIndex

> **instanceIndex**: `number`

Defined in: [src/core/raycast/ray-intersector.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L61)

实例下标（非实例为 `-1`）

***

### inverseMatrix

> **inverseMatrix**: [`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/raycast/ray-intersector.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L59)

`worldMatrix` 的逆（已由 `Raycaster` 校验可逆）

***

### material

> **material**: [`AbstractMaterial`](../../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/core/raycast/ray-intersector.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L55)

当前材质

***

### nearest

> **nearest**: `number`

Defined in: [src/core/raycast/ray-intersector.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L63)

当前已知最近命中距离，供相交器做提前退出

***

### options

> **options**: `Readonly`\<[`RaycastOptions`](../../raycast-options/interfaces/RaycastOptions.md)\>

Defined in: [src/core/raycast/ray-intersector.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L65)

本次查询生效的选项（只读）

***

### ray

> **ray**: [`Ray`](../../../../math/ray/classes/Ray.md)

Defined in: [src/core/raycast/ray-intersector.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L45)

模型空间射线（`t` 与世界一致）

***

### worldMatrix

> **worldMatrix**: [`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/raycast/ray-intersector.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L57)

该实例的世界矩阵（普通组件为实体世界矩阵；实例批为 `world × instanceMatrix`）

***

### worldRay

> **worldRay**: [`Ray`](../../../../math/ray/classes/Ray.md)

Defined in: [src/core/raycast/ray-intersector.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-intersector.ts#L47)

世界空间射线
