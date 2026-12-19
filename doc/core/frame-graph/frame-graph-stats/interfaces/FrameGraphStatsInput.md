[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-stats](../README.md) / FrameGraphStatsInput

# Interface: FrameGraphStatsInput

Defined in: [src/core/frame-graph/frame-graph-stats.ts:112](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L112)

采集统计的输入。

## Properties

### alias

> **alias**: [`RGAliasPlan`](../../frame-graph-memory/interfaces/RGAliasPlan.md) \| `null`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L115)

***

### cpuMs?

> `optional` **cpuMs?**: `ReadonlyMap`\<`string`, `number`\>

Defined in: [src/core/frame-graph/frame-graph-stats.ts:123](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L123)

CPU 录制毫秒（按 Pass 名索引）。

***

### executed

> **executed**: readonly `string`[]

Defined in: [src/core/frame-graph/frame-graph-stats.ts:117](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L117)

本帧实际执行的 Pass 名（顺序不重要）。

***

### frameId

> **frameId**: `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L113)

***

### gpuMs?

> `optional` **gpuMs?**: `ReadonlyMap`\<`string`, `number`\>

Defined in: [src/core/frame-graph/frame-graph-stats.ts:121](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L121)

GPU 毫秒（按 Pass 名索引；无计时时省略）。

***

### result

> **result**: [`RGCompileResult`](../../frame-graph-types/interfaces/RGCompileResult.md)

Defined in: [src/core/frame-graph/frame-graph-stats.ts:114](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L114)

***

### skipped

> **skipped**: readonly `string`[]

Defined in: [src/core/frame-graph/frame-graph-stats.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L119)

本帧因缺实现而跳过的 Pass。

***

### uniformArena?

> `optional` **uniformArena?**: `object`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:129](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L129)

本帧 uniform arena 的统计。

只需要这三个字段，避免 stats 模块依赖 `Renderer` / `UniformArena` 实现。

#### overflowSlots

> **overflowSlots**: `number`

#### slotsUsed

> **slotsUsed**: `number`

#### usedBytes

> **usedBytes**: `number`
