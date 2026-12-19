[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/spatial/spatial-index](../README.md) / SpatialIndexOptions

# Interface: SpatialIndexOptions

Defined in: [src/core/spatial/spatial-index.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L17)

空间索引创建选项（单元格尺寸、最大深度等）。

## Properties

### componentTypes?

> `optional` **componentTypes?**: [`COMPONENT_TYPE`](../../../../constant/enumerations/COMPONENT_TYPE.md)[]

Defined in: [src/core/spatial/spatial-index.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L30)

参与索引的组件类型（默认 MESH / INSTANCED_MESH / LOD_MESH）

***

### maxDepth?

> `optional` **maxDepth?**: `number`

Defined in: [src/core/spatial/spatial-index.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L19)

最大深度（默认 6）

***

### maxItemsPerNode?

> `optional` **maxItemsPerNode?**: `number`

Defined in: [src/core/spatial/spatial-index.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L21)

叶子节点容量（默认 8）

***

### minNodeSize?

> `optional` **minNodeSize?**: `number`

Defined in: [src/core/spatial/spatial-index.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L23)

最小节点尺寸（默认 0.01，世界单位）

***

### trackMoving?

> `optional` **trackMoving?**: `boolean`

Defined in: [src/core/spatial/spatial-index.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L28)

是否每帧按 `transform.worldVersion` 增量重挂移动物体（默认 `true`）。
关闭后索引只保证**静态集合**正确，移动物体请自行 `rebuild()`。
