[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-stats](../README.md) / mergeFrameGraphStats

# Function: mergeFrameGraphStats()

> **mergeFrameGraphStats**(`snapshots`): [`FrameGraphStatsSnapshot`](../interfaces/FrameGraphStatsSnapshot.md)

Defined in: [src/core/frame-graph/frame-graph-stats.ts:191](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L191)

合并多份快照（多视口用：各计数字段求和、取最大帧号）。

## Parameters

### snapshots

readonly [`FrameGraphStatsSnapshot`](../interfaces/FrameGraphStatsSnapshot.md)[]

快照数组

## Returns

[`FrameGraphStatsSnapshot`](../interfaces/FrameGraphStatsSnapshot.md)

合并后的快照
