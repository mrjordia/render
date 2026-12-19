[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/canvas-group](../README.md) / CanvasGroupStatus

# Interface: CanvasGroupStatus

Defined in: [src/core/render/canvas-group.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L28)

Canvas 组状态快照（共享目标所有权 / 参与者数量 / 显存估算等，用于诊断）。

## Properties

### format

> **format**: `string` \| `null`

Defined in: [src/core/render/canvas-group.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L34)

共享目标格式；未共享为 null。

***

### height

> **height**: `number`

Defined in: [src/core/render/canvas-group.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L37)

***

### id

> **id**: `string`

Defined in: [src/core/render/canvas-group.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L30)

组 id（诊断/日志用；未共享时仍存在）。

***

### memory

> **memory**: [`SharedTargetMemory`](SharedTargetMemory.md)

Defined in: [src/core/render/canvas-group.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L45)

共享目标显存估算（字节）。

***

### participantCount

> **participantCount**: `number`

Defined in: [src/core/render/canvas-group.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L43)

当前共享参与者数量。

***

### revision

> **revision**: `number`

Defined in: [src/core/render/canvas-group.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L41)

共享目标创建/重建次数（每次 create 或尺寸变化 +1）。

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/core/render/canvas-group.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L39)

共享目标采样数；未共享为 0。

***

### shared

> **shared**: `boolean`

Defined in: [src/core/render/canvas-group.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L32)

当前是否持有共享场景目标。

***

### width

> **width**: `number`

Defined in: [src/core/render/canvas-group.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L36)

共享目标宽度；未共享为 0。
