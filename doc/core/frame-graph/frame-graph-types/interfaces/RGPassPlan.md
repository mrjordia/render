[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGPassPlan

# Interface: RGPassPlan

Defined in: [src/core/frame-graph/frame-graph-types.ts:132](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-types.ts#L132)

编译后的 Pass。

## Properties

### index

> **index**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:136](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-types.ts#L136)

执行顺序（0 起）。

***

### name

> **name**: `string`

Defined in: [src/core/frame-graph/frame-graph-types.ts:134](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-types.ts#L134)

Pass 名称。

***

### ops

> **ops**: `Record`\<`string`, [`RGAttachmentOps`](RGAttachmentOps.md)\>

Defined in: [src/core/frame-graph/frame-graph-types.ts:142](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-types.ts#L142)

每个写入附件的 ops。

***

### reads

> **reads**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:138](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-types.ts#L138)

读取的资源键。

***

### writes

> **writes**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:140](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-types.ts#L140)

写入的资源键。
