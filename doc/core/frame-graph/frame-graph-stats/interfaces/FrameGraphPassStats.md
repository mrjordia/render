[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-stats](../README.md) / FrameGraphPassStats

# Interface: FrameGraphPassStats

Defined in: [src/core/frame-graph/frame-graph-stats.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L13)

单个 Pass 的统计。

## Properties

### bandwidthBytes

> **bandwidthBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L21)

读写带宽估算（字节/帧）。

***

### cpuMs

> **cpuMs**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L19)

CPU 录制毫秒（总是可用）。

***

### gpuMs

> **gpuMs**: `number` \| `null`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L17)

GPU 毫秒；无 `timestamp-query` 时为 `null`。

***

### name

> **name**: `string`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L15)

Pass 名称。

***

### reads

> **reads**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-stats.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L23)

读资源名。

***

### writes

> **writes**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-stats.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L25)

写资源名。
