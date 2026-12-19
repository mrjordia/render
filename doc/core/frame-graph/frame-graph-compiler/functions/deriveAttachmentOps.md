[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-compiler](../README.md) / deriveAttachmentOps

# Function: deriveAttachmentOps()

> **deriveAttachmentOps**(`lifetime`, `isFirstWrite`, `isLastUse`): [`RGAttachmentOps`](../../frame-graph-types/interfaces/RGAttachmentOps.md)

Defined in: [src/core/frame-graph/frame-graph-compiler.ts:287](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/frame-graph/frame-graph-compiler.ts#L287)

推导单个附件的 `loadOp` / `storeOp`。

## Parameters

### lifetime

[`RG_RESOURCE_LIFETIME`](../../frame-graph-types/enumerations/RG_RESOURCE_LIFETIME.md)

资源生命周期

### isFirstWrite

`boolean`

是否为该资源的首次写入

### isLastUse

`boolean`

是否为该资源的最后一次使用

## Returns

[`RGAttachmentOps`](../../frame-graph-types/interfaces/RGAttachmentOps.md)

附件的加载 / 存储操作，以及是否为推导值（`derived`）

## Remarks

外部 / 持久资源保持 load/store（清屏交由既有令牌决定）；
瞬态资源首次写入清屏、最后一次使用后丢弃。
