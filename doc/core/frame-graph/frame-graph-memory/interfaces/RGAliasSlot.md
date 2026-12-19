[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-memory](../README.md) / RGAliasSlot

# Interface: RGAliasSlot

Defined in: [src/core/frame-graph/frame-graph-memory.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L18)

一个物理槽位（= 一块真实纹理）。

## Properties

### bytes

> **bytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L28)

单块纹理字节数。

***

### format

> **format**: `string`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L23)

***

### height

> **height**: `number`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L25)

***

### id

> **id**: `number`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L20)

槽位序号（0 起，确定性分配）。

***

### key

> **key**: `string`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L22)

形状键：`format|widthxheight|sampleCount`。

***

### resources

> **resources**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-memory.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L30)

映射到该槽位的逻辑资源（按首次使用顺序）。

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L26)

***

### width

> **width**: `number`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L24)
