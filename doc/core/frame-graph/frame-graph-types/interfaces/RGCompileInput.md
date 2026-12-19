[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGCompileInput

# Interface: RGCompileInput

Defined in: [src/core/frame-graph/frame-graph-types.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L69)

编译输入。

## Properties

### height

> **height**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L73)

视口像素高。

***

### outputs?

> `optional` **outputs?**: readonly `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L83)

必须保留的资源根（可达性分析的起点）。

省略时自动取「被写但从没被读」的终端资源；`EXTERNAL` 资源始终保留。

***

### passes

> **passes**: readonly [`RGPassDesc`](RGPassDesc.md)[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L77)

Pass 声明（声明顺序即同优先级时的稳定排序依据）。

***

### resources

> **resources**: readonly [`RGTextureDesc`](RGTextureDesc.md)[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L75)

资源声明。

***

### width

> **width**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L71)

视口像素宽（用于按 `scale` 推导资源尺寸）。
