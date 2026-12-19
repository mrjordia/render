[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-memory](../README.md) / resourceShapeKey

# Function: resourceShapeKey()

> **resourceShapeKey**(`resource`): `string`

Defined in: [src/core/frame-graph/frame-graph-memory.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L57)

生成资源形状键（`format|宽x高|采样数`）：只有形状完全一致的资源才能共用物理纹理。

## Parameters

### resource

[`RGResourceInfo`](../../frame-graph-types/interfaces/RGResourceInfo.md)

资源信息

## Returns

`string`

形状键字符串
