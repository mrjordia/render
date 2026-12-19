[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/spatial/octree](../README.md) / SpatialEntry

# Interface: SpatialEntry

Defined in: [src/core/spatial/octree.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L17)

空间索引条目：一个可渲染组件 + 它的**世界空间**包围体。

包围体口径必须与 `RenderSystem` 的剔除**逐字一致**：
`worldSphere = transformSphereByMat44(component.localBoundingSphere, transform.worldMatrix)`。

## Properties

### component

> **component**: [`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)

Defined in: [src/core/spatial/octree.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L18)

***

### cx

> **cx**: `number`

Defined in: [src/core/spatial/octree.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L21)

世界空间包围球

***

### cy

> **cy**: `number`

Defined in: [src/core/spatial/octree.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L22)

***

### cz

> **cz**: `number`

Defined in: [src/core/spatial/octree.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L23)

***

### entity

> **entity**: [`Entity`](../../../entity/classes/Entity.md)

Defined in: [src/core/spatial/octree.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L19)

***

### maxX

> **maxX**: `number`

Defined in: [src/core/spatial/octree.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L29)

***

### maxY

> **maxY**: `number`

Defined in: [src/core/spatial/octree.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L30)

***

### maxZ

> **maxZ**: `number`

Defined in: [src/core/spatial/octree.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L31)

***

### minX

> **minX**: `number`

Defined in: [src/core/spatial/octree.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L26)

世界空间 AABB（射线粗筛用）

***

### minY

> **minY**: `number`

Defined in: [src/core/spatial/octree.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L27)

***

### minZ

> **minZ**: `number`

Defined in: [src/core/spatial/octree.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L28)

***

### node

> **node**: [`OctreeNode`](../classes/OctreeNode.md) \| `null`

Defined in: [src/core/spatial/octree.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L35)

所属叶子节点（`remove` 时 O(1) 定位）

***

### radius

> **radius**: `number`

Defined in: [src/core/spatial/octree.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L24)

***

### worldVersion

> **worldVersion**: `number`

Defined in: [src/core/spatial/octree.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/octree.ts#L33)

建立/更新时的世界矩阵版本（增量刷新用）
