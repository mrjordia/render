[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-attachment-manager](../README.md) / RenderAttachmentManager

# Class: RenderAttachmentManager

Defined in: [src/core/render/render-attachment-manager.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-attachment-manager.ts#L10)

渲染附件管理器：按尺寸 / sampleCount 构建并在尺寸变化时重建颜色 / 深度附件。

## Constructors

### Constructor

> **new RenderAttachmentManager**(`renderer`): `RenderAttachmentManager`

Defined in: [src/core/render/render-attachment-manager.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-attachment-manager.ts#L16)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

#### Returns

`RenderAttachmentManager`

## Accessors

### depthStencilTextureResource

#### Get Signature

> **get** **depthStencilTextureResource**(): [`GPUTextureResource`](../../../resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/core/render/render-attachment-manager.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-attachment-manager.ts#L57)

##### Returns

[`GPUTextureResource`](../../../resource/gpu-texture-resource/classes/GPUTextureResource.md)

***

### msaaTextureResource

#### Get Signature

> **get** **msaaTextureResource**(): [`GPUTextureResource`](../../../resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/core/render/render-attachment-manager.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-attachment-manager.ts#L61)

##### Returns

[`GPUTextureResource`](../../../resource/gpu-texture-resource/classes/GPUTextureResource.md)

***

### sampleCount

#### Get Signature

> **get** **sampleCount**(): `number`

Defined in: [src/core/render/render-attachment-manager.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-attachment-manager.ts#L65)

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/render/render-attachment-manager.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-attachment-manager.ts#L69)

#### Returns

`void`

***

### rebuild()

> **rebuild**(`width`, `height`): `void`

Defined in: [src/core/render/render-attachment-manager.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-attachment-manager.ts#L21)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`
