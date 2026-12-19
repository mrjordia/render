[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command](../README.md) / BlitCommand

# Interface: BlitCommand

Defined in: [src/core/render/render-command.ts:95](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L95)

Blit 命令（后处理 / 屏幕拷贝）：把源纹理绘制到目标视图。

## Properties

### bindGroup

> **bindGroup**: `GPUBindGroup`

Defined in: [src/core/render/render-command.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L101)

***

### clearValue?

> `optional` **clearValue?**: `GPUColor`

Defined in: [src/core/render/render-command.ts:110](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L110)

***

### dstView

> **dstView**: `GPUTextureView`

Defined in: [src/core/render/render-command.ts:99](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L99)

***

### dynamicOffsets?

> `optional` **dynamicOffsets?**: `number`[]

Defined in: [src/core/render/render-command.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L118)

动态偏移（`hasDynamicOffset` 的绑定）。

用于 `UniformArena` 的每 Pass 槽位：同一 bind group layout + 同一 buffer

***

### loadOp?

> `optional` **loadOp?**: `GPULoadOp`

Defined in: [src/core/render/render-command.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L109)

默认 clear；多视口 Present 时后续视口使用 load

***

### passPriority

> **passPriority**: [`PASS_PRIORITY`](../../../../constant/enumerations/PASS_PRIORITY.md)

Defined in: [src/core/render/render-command.ts:97](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L97)

***

### pipeline

> **pipeline**: `GPURenderPipeline`

Defined in: [src/core/render/render-command.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L100)

***

### srcView

> **srcView**: `GPUTextureView`

Defined in: [src/core/render/render-command.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L98)

***

### timestampWrites?

> `optional` **timestampWrites?**: `GPURenderPassTimestampWrites`

Defined in: [src/core/render/render-command.ts:112](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L112)

Pass 级 GPU 计时（`timestamp-query`）；省略则不写时间戳

***

### type

> **type**: [`POST_BLIT`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#post_blit) \| [`COPY_SCREEN`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#copy_screen)

Defined in: [src/core/render/render-command.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L96)

***

### viewport

> **viewport**: [`Viewport`](../../../viewport/classes/Viewport.md)

Defined in: [src/core/render/render-command.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L102)

***

### viewportH?

> `optional` **viewportH?**: `number`

Defined in: [src/core/render/render-command.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L107)

***

### viewportW?

> `optional` **viewportW?**: `number`

Defined in: [src/core/render/render-command.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L106)

***

### viewportX?

> `optional` **viewportX?**: `number`

Defined in: [src/core/render/render-command.ts:104](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L104)

目标矩形；省略时覆盖整个附件（后处理内部 RT 使用）

***

### viewportY?

> `optional` **viewportY?**: `number`

Defined in: [src/core/render/render-command.ts:105](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L105)
