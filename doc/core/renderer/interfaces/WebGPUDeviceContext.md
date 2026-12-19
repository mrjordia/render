[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/renderer](../README.md) / WebGPUDeviceContext

# Interface: WebGPUDeviceContext

Defined in: [src/core/renderer.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L23)

WebGPU 画布上下文快照（context + 交换链格式 + 尺寸）。

## Properties

### context

> **context**: `GPUCanvasContext`

Defined in: [src/core/renderer.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L25)

Canvas 的 WebGPU 上下文。

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/core/renderer.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L27)

交换链纹理格式。

***

### size

> **size**: `object`

Defined in: [src/core/renderer.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L29)

逻辑尺寸（宽 / 高）。

#### height

> **height**: `number`

#### width

> **width**: `number`
