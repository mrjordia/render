[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command](../README.md) / RenderFrameStats

# Class: RenderFrameStats

Defined in: [src/core/render/render-command.ts:291](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L291)

单帧渲染统计（draw call / 三角形数 / Pass 数 / 管线与 RT 切换 / 计算与拷贝次数）。

## Constructors

### Constructor

> **new RenderFrameStats**(): `RenderFrameStats`

#### Returns

`RenderFrameStats`

## Properties

### bufferCopy

> **bufferCopy**: `number` = `0`

Defined in: [src/core/render/render-command.ts:301](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L301)

每帧缓冲拷贝次数（回读暂存等）

***

### computeDispatch

> **computeDispatch**: `number` = `0`

Defined in: [src/core/render/render-command.ts:299](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L299)

每帧 ComputePass 中的 dispatch 次数

***

### drawCall

> **drawCall**: `number` = `0`

Defined in: [src/core/render/render-command.ts:292](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L292)

***

### indexedDrawCall

> **indexedDrawCall**: `number` = `0`

Defined in: [src/core/render/render-command.ts:293](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L293)

***

### passCount

> **passCount**: `number` = `0`

Defined in: [src/core/render/render-command.ts:295](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L295)

***

### pipelineSwitch

> **pipelineSwitch**: `number` = `0`

Defined in: [src/core/render/render-command.ts:296](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L296)

***

### rtSwitch

> **rtSwitch**: `number` = `0`

Defined in: [src/core/render/render-command.ts:297](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L297)

***

### totalTriangles

> **totalTriangles**: `number` = `0`

Defined in: [src/core/render/render-command.ts:294](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L294)

## Methods

### reset()

> **reset**(): `void`

Defined in: [src/core/render/render-command.ts:303](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L303)

#### Returns

`void`
