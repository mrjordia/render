[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGTextureDesc

# Interface: RGTextureDesc

Defined in: [src/core/frame-graph/frame-graph-types.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L26)

纹理资源声明（编译期）。

## Properties

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/core/frame-graph/frame-graph-types.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L32)

颜色空间；默认 `LINEAR_SRGB`（后处理链内一律线性）。

***

### fixedSize?

> `optional` **fixedSize?**: `object`

Defined in: [src/core/frame-graph/frame-graph-types.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L36)

固定尺寸（优先于 `scale`，用于 LUT / 1×1 资源）。

#### height

> **height**: `number`

#### width

> **width**: `number`

***

### format

> **format**: `string`

Defined in: [src/core/frame-graph/frame-graph-types.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L30)

`GPUTextureFormat`；用 string 以便纯函数单测。

***

### label?

> `optional` **label?**: `string`

Defined in: [src/core/frame-graph/frame-graph-types.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L42)

调试标签。

***

### lifetime?

> `optional` **lifetime?**: [`RG_RESOURCE_LIFETIME`](../enumerations/RG_RESOURCE_LIFETIME.md)

Defined in: [src/core/frame-graph/frame-graph-types.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L38)

生命周期；默认 `TRANSIENT`。

***

### name

> **name**: `string`

Defined in: [src/core/frame-graph/frame-graph-types.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L28)

资源键（同一张图内唯一）。

***

### sampleCount?

> `optional` **sampleCount?**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L40)

采样数（MSAA）；默认 1。

***

### scale?

> `optional` **scale?**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L34)

相对视口分辨率的缩放（1 / 0.5 / 0.25 …）；默认 1。
