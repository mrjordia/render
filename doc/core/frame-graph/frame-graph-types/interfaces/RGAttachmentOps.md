[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGAttachmentOps

# Interface: RGAttachmentOps

Defined in: [src/core/frame-graph/frame-graph-types.ts:119](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-types.ts#L119)

单个 Pass 对单个资源的 `loadOp` / `storeOp`。

## Properties

### derived

> **derived**: `boolean`

Defined in: [src/core/frame-graph/frame-graph-types.ts:125](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-types.ts#L125)

是否由 FrameGraph 推导（external / persistent 为 false）。

***

### loadOp

> **loadOp**: [`ATTACHMENT_LOAD_OP`](../../../../constant/enumerations/ATTACHMENT_LOAD_OP.md)

Defined in: [src/core/frame-graph/frame-graph-types.ts:121](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-types.ts#L121)

加载操作（clear / load）。

***

### storeOp

> **storeOp**: [`ATTACHMENT_STORE_OP`](../../../../constant/enumerations/ATTACHMENT_STORE_OP.md)

Defined in: [src/core/frame-graph/frame-graph-types.ts:123](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-types.ts#L123)

存储操作（store / discard）。
