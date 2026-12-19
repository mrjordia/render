[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-stats](../README.md) / FrameGraphStatsSnapshot

# Interface: FrameGraphStatsSnapshot

Defined in: [src/core/frame-graph/frame-graph-stats.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L32)

帧图统计快照。

## Properties

### executedPasses

> **executedPasses**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L39)

***

### frameId

> **frameId**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L34)

采集时的帧号（由调用方提供）。

***

### gpuTiming

> **gpuTiming**: `boolean`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L36)

本次是否拿到了 GPU 计时。

***

### passes

> **passes**: [`FrameGraphPassStats`](FrameGraphPassStats.md)[]

Defined in: [src/core/frame-graph/frame-graph-stats.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L38)

各 Pass 的统计（按执行顺序）。

***

### peakTransientBytes

> **peakTransientBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L48)

编译器给出的形状无关峰值下界。

***

### physicalBytes

> **physicalBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L44)

瞬态资源物理字节（别名后实际占用）。

***

### savedBytes

> **savedBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L46)

别名节省字节。

***

### skippedPasses

> **skippedPasses**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L40)

***

### totalGpuMs

> **totalGpuMs**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L50)

所有 Pass 的 GPU 毫秒合计（无计时时为 0）。

***

### transientBytes

> **transientBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L42)

瞬态资源逻辑字节（不做别名时的占用）。

***

### uniformBytes

> **uniformBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L54)

本帧 uniform 上传字节数（含对齐填充）。

***

### uniformOverflowFallbacks

> **uniformOverflowFallbacks**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L56)

累计 uniform 槽位耗尽次数（溢出兜底）。

***

### uniformSlots

> **uniformSlots**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L52)

本帧占用的 uniform 槽位数（Phase C6）。
