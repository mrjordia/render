[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/renderer](../README.md) / WebGPUDeviceContext

# Interface: WebGPUDeviceContext

Defined in: [src/core/renderer.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/renderer.ts#L23)

WebGPU 画布上下文快照（context + 交换链格式 + 尺寸）。

## Properties

### context

> **context**: `GPUCanvasContext`

Defined in: [src/core/renderer.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/renderer.ts#L25)

Canvas 的 WebGPU 上下文。

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/core/renderer.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/renderer.ts#L27)

交换链纹理格式。

***

### size

> **size**: `object`

Defined in: [src/core/renderer.ts:29](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/renderer.ts#L29)

逻辑尺寸（宽 / 高）。

#### height

> **height**: `number`

#### width

> **width**: `number`
