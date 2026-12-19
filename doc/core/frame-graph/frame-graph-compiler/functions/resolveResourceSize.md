[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-compiler](../README.md) / resolveResourceSize

# Function: resolveResourceSize()

> **resolveResourceSize**(`desc`, `viewWidth`, `viewHeight`): `object`

Defined in: [src/core/frame-graph/frame-graph-compiler.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-compiler.ts#L32)

计算资源尺寸（`fixedSize` 优先，其次按 `scale` 缩放视口）。

## Parameters

### desc

[`RGTextureDesc`](../../frame-graph-types/interfaces/RGTextureDesc.md)

资源描述

### viewWidth

`number`

视口宽度（像素）

### viewHeight

`number`

视口高度（像素）

## Returns

`object`

计算后的宽高与采样数

### height

> **height**: `number`

### sampleCount

> **sampleCount**: `number`

### width

> **width**: `number`
