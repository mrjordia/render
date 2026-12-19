[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/pass-controller](../README.md) / PassController

# Class: PassController

Defined in: [src/core/render/pass-controller.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L9)

Pass 控制器：管理 `GPURenderPassEncoder` 的开启 / 结束与深度清屏。

## Constructors

### Constructor

> **new PassController**(`renderer`): `PassController`

Defined in: [src/core/render/pass-controller.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L16)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

#### Returns

`PassController`

## Properties

### currentPass

> **currentPass**: `GPURenderPassEncoder` \| `null` = `null`

Defined in: [src/core/render/pass-controller.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L10)

***

### currentViewport

> **currentViewport**: [`Viewport`](../../../viewport/classes/Viewport.md) \| `null` = `null`

Defined in: [src/core/render/pass-controller.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L11)

## Accessors

### commandEncoder

#### Set Signature

> **set** **commandEncoder**(`value`): `void`

Defined in: [src/core/render/pass-controller.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L20)

##### Parameters

###### value

`GPUCommandEncoder` \| `null`

##### Returns

`void`

## Methods

### beginViewportRenderPass()

> **beginViewportRenderPass**(`viewport`): `void`

Defined in: [src/core/render/pass-controller.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L24)

#### Parameters

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

***

### clearDepthAttachment()

> **clearDepthAttachment**(): `void`

Defined in: [src/core/render/pass-controller.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L75)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/render/pass-controller.ts:132](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L132)

#### Returns

`void`

***

### endViewportRenderPass()

> **endViewportRenderPass**(): `void`

Defined in: [src/core/render/pass-controller.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pass-controller.ts#L70)

#### Returns

`void`
