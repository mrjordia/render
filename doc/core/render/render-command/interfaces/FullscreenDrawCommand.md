[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command](../README.md) / FullscreenDrawCommand

# Interface: FullscreenDrawCommand

Defined in: [src/core/render/render-command.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L137)

与 `BlitCommand`（POST_BLIT）的关键差异：**不接管 pass 生命周期**。
`POST_BLIT` 会 `currentPass.end()` 后自开一个无深度的 pass，若插在
ClearPass 与 GeometryPass 之间，会让后续几何的 DRAW 落在 pass 之外；
本命令只在既有 pass 里 setPipeline / setBindGroup / draw(3)。

## Properties

### bindGroup

> **bindGroup**: `GPUBindGroup`

Defined in: [src/core/render/render-command.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L141)

***

### bindGroupIndex?

> `optional` **bindGroupIndex?**: `number`

Defined in: [src/core/render/render-command.ts:143](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L143)

默认 0

***

### dynamicOffsets?

> `optional` **dynamicOffsets?**: `number`[]

Defined in: [src/core/render/render-command.ts:144](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L144)

***

### passPriority

> **passPriority**: [`PASS_PRIORITY`](../../../../constant/enumerations/PASS_PRIORITY.md)

Defined in: [src/core/render/render-command.ts:139](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L139)

***

### pipeline

> **pipeline**: `GPURenderPipeline`

Defined in: [src/core/render/render-command.ts:140](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L140)

***

### type

> **type**: [`FULLSCREEN_DRAW`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#fullscreen_draw)

Defined in: [src/core/render/render-command.ts:138](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L138)

***

### viewportH?

> `optional` **viewportH?**: `number`

Defined in: [src/core/render/render-command.ts:149](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L149)

***

### viewportW?

> `optional` **viewportW?**: `number`

Defined in: [src/core/render/render-command.ts:148](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L148)

***

### viewportX?

> `optional` **viewportX?**: `number`

Defined in: [src/core/render/render-command.ts:146](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L146)

目标矩形；省略 = 整个附件（由当前 pass 的 viewport 决定）

***

### viewportY?

> `optional` **viewportY?**: `number`

Defined in: [src/core/render/render-command.ts:147](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L147)
