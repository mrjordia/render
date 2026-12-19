[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-executor](../README.md) / executeFrameGraph

# Function: executeFrameGraph()

> **executeFrameGraph**(`options`): [`RGExecuteResult`](../interfaces/RGExecuteResult.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:241](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-executor.ts#L241)

按编译结果执行 Frame Graph。

## Parameters

### options

[`RGExecuteOptions`](../interfaces/RGExecuteOptions.md)

执行选项（队列 / 视口 / 编译结果 / 外部视图 / 瞬态 / arena 等）

## Returns

[`RGExecuteResult`](../interfaces/RGExecuteResult.md)

实际录制与跳过的 Pass 名单

## Remarks

纯录制：所有命令进入 `options.queue`，由调用方（视口循环）统一 `submit`；
缺失实现的 Pass 会被跳过并记录。
