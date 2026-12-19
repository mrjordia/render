[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-stats](../README.md) / mergeFrameGraphStats

# Function: mergeFrameGraphStats()

> **mergeFrameGraphStats**(`snapshots`): [`FrameGraphStatsSnapshot`](../interfaces/FrameGraphStatsSnapshot.md)

Defined in: [src/core/frame-graph/frame-graph-stats.ts:191](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-stats.ts#L191)

合并多份快照（多视口用：各计数字段求和、取最大帧号）。

## Parameters

### snapshots

readonly [`FrameGraphStatsSnapshot`](../interfaces/FrameGraphStatsSnapshot.md)[]

快照数组

## Returns

[`FrameGraphStatsSnapshot`](../interfaces/FrameGraphStatsSnapshot.md)

合并后的快照
