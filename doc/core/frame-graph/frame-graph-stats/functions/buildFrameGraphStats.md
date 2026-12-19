[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-stats](../README.md) / buildFrameGraphStats

# Function: buildFrameGraphStats()

> **buildFrameGraphStats**(`input`): [`FrameGraphStatsSnapshot`](../interfaces/FrameGraphStatsSnapshot.md)

Defined in: [src/core/frame-graph/frame-graph-stats.ts:142](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-stats.ts#L142)

构建统计快照。

## Parameters

### input

[`FrameGraphStatsInput`](../interfaces/FrameGraphStatsInput.md)

采集输入

## Returns

[`FrameGraphStatsSnapshot`](../interfaces/FrameGraphStatsSnapshot.md)

统计快照

## Remarks

- `gpuMs` 缺省或某 Pass 没有值时，该 Pass 的 `gpuMs` 为 `null`；
- `gpuTiming` 为 true 仅当至少一个 Pass 拿到了 GPU 毫秒。
