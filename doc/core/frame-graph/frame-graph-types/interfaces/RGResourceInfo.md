[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGResourceInfo

# Interface: RGResourceInfo

Defined in: [src/core/frame-graph/frame-graph-types.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L90)

单个资源在编译后的信息。

## Properties

### bytes

> **bytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L102)

显存估算（字节）。

***

### culled

> **culled**: `boolean`

Defined in: [src/core/frame-graph/frame-graph-types.ts:104](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L104)

是否被裁剪。

***

### desc

> **desc**: [`RGTextureDesc`](RGTextureDesc.md)

Defined in: [src/core/frame-graph/frame-graph-types.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L94)

原始资源声明。

***

### firstWriteIndex

> **firstWriteIndex**: `number` \| `null`

Defined in: [src/core/frame-graph/frame-graph-types.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L106)

首个写入该资源的 Pass 序号（无写入为 null）。

***

### height

> **height**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:99](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L99)

***

### lastUseIndex

> **lastUseIndex**: `number` \| `null`

Defined in: [src/core/frame-graph/frame-graph-types.ts:108](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L108)

最后一次使用（读或写）的 Pass 序号。

***

### lifetime

> **lifetime**: [`RG_RESOURCE_LIFETIME`](../enumerations/RG_RESOURCE_LIFETIME.md)

Defined in: [src/core/frame-graph/frame-graph-types.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L96)

生效的生命周期。

***

### name

> **name**: `string`

Defined in: [src/core/frame-graph/frame-graph-types.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L92)

资源键。

***

### readers

> **readers**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:112](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L112)

读取者（按执行顺序）。

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L100)

***

### width

> **width**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L98)

推导出的像素尺寸。

***

### writers

> **writers**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:110](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L110)

写入者（按执行顺序）。
