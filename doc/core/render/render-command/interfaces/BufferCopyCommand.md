[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command](../README.md) / BufferCopyCommand

# Interface: BufferCopyCommand

Defined in: [src/core/render/render-command.ts:270](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L270)

缓冲拷贝命令（回读暂存）。
与 compute 一同先于渲染编码，保证读到本帧计算结果。

## Properties

### destination

> **destination**: `GPUBuffer`

Defined in: [src/core/render/render-command.ts:274](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L274)

***

### destinationOffset

> **destinationOffset**: `number`

Defined in: [src/core/render/render-command.ts:276](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L276)

***

### label?

> `optional` **label?**: `string`

Defined in: [src/core/render/render-command.ts:278](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L278)

***

### passPriority

> **passPriority**: [`PASS_PRIORITY`](../../../../constant/enumerations/PASS_PRIORITY.md)

Defined in: [src/core/render/render-command.ts:272](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L272)

***

### size

> **size**: `number`

Defined in: [src/core/render/render-command.ts:277](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L277)

***

### source

> **source**: `GPUBuffer`

Defined in: [src/core/render/render-command.ts:273](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L273)

***

### sourceOffset

> **sourceOffset**: `number`

Defined in: [src/core/render/render-command.ts:275](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L275)

***

### type

> **type**: [`BUFFER_COPY`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#buffer_copy)

Defined in: [src/core/render/render-command.ts:271](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L271)

***

### viewport

> **viewport**: [`Viewport`](../../../viewport/classes/Viewport.md)

Defined in: [src/core/render/render-command.ts:279](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L279)
