[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command](../README.md) / RenderPassControlCommand

# Interface: RenderPassControlCommand

Defined in: [src/core/render/render-command.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L83)

RenderPass 控制命令（开始 / 结束 / 深度清屏）。

## Properties

### desc

> **desc**: [`RenderPassDesc`](RenderPassDesc.md)

Defined in: [src/core/render/render-command.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L86)

***

### isOfflinePass?

> `optional` **isOfflinePass?**: `boolean`

Defined in: [src/core/render/render-command.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L88)

***

### passPriority

> **passPriority**: [`PASS_PRIORITY`](../../../../constant/enumerations/PASS_PRIORITY.md)

Defined in: [src/core/render/render-command.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L85)

***

### type

> **type**: [`BEGIN_RENDER_PASS`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#begin_render_pass) \| [`END_RENDER_PASS`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#end_render_pass) \| [`CLEAR_DEPTH`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#clear_depth)

Defined in: [src/core/render/render-command.ts:84](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L84)

***

### viewport

> **viewport**: [`Viewport`](../../../viewport/classes/Viewport.md)

Defined in: [src/core/render/render-command.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L87)
