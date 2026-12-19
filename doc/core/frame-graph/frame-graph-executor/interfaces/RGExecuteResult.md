[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-executor](../README.md) / RGExecuteResult

# Interface: RGExecuteResult

Defined in: [src/core/frame-graph/frame-graph-executor.ts:127](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-executor.ts#L127)

执行结果（诊断）。

## Properties

### executed

> **executed**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-executor.ts:129](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-executor.ts#L129)

实际录制的 Pass（按执行顺序）。

***

### skipped

> **skipped**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-executor.ts:131](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-executor.ts#L131)

因缺少实现而跳过的 Pass。
