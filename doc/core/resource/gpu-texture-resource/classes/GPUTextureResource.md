[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/resource/gpu-texture-resource](../README.md) / GPUTextureResource

# Class: GPUTextureResource

Defined in: [src/core/resource/gpu-texture-resource.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L10)

`GPUTexture` 资源封装（含纹理视图缓存）。

## Extends

- [`AbstractResource`](../../abstract-resource/classes/AbstractResource.md)

## Constructors

### Constructor

> **new GPUTextureResource**(`desc`, `data?`): `GPUTextureResource`

Defined in: [src/core/resource/gpu-texture-resource.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L18)

#### Parameters

##### desc

`GPUTextureDescriptor`

##### data?

`ArrayBufferView`\<`ArrayBufferLike`\>

#### Returns

`GPUTextureResource`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`constructor`](../../abstract-resource/classes/AbstractResource.md#constructor)

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/gpu-texture-resource.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L12)

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`destroyed`](../../abstract-resource/classes/AbstractResource.md#destroyed)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`id`](../../abstract-resource/classes/AbstractResource.md#id)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`revision`](../../abstract-resource/classes/AbstractResource.md#revision)

***

### type

> `readonly` **type**: [`TEXTURE`](../../../../constant/enumerations/RESOURCE_TYPE.md#texture) = `RESOURCE_TYPE.TEXTURE`

Defined in: [src/core/resource/gpu-texture-resource.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L11)

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`type`](../../abstract-resource/classes/AbstractResource.md#type)

## Accessors

### descriptor

#### Get Signature

> **get** **descriptor**(): `GPUTextureDescriptor`

Defined in: [src/core/resource/gpu-texture-resource.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L26)

##### Returns

`GPUTextureDescriptor`

***

### texture

#### Get Signature

> **get** **texture**(): `GPUTexture`

Defined in: [src/core/resource/gpu-texture-resource.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L30)

##### Returns

`GPUTexture`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/resource/gpu-texture-resource.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L87)

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`destroy`](../../abstract-resource/classes/AbstractResource.md#destroy)

***

### getView()

> **getView**(`descriptor?`): `GPUTextureView`

Defined in: [src/core/resource/gpu-texture-resource.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L100)

#### Parameters

##### descriptor?

`GPUTextureViewDescriptor`

#### Returns

`GPUTextureView`

***

### recreate()

> **recreate**(): `void`

Defined in: [src/core/resource/gpu-texture-resource.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L94)

重建底层 GPU 资源。
CPU 资源（骨架、动画剪辑等）可实现为空操作；
需要异步恢复的资源（纹理重新下载等）可返回 Promise。

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`recreate`](../../abstract-resource/classes/AbstractResource.md#recreate)

***

### write()

> **write**(`data`, `layout`, `size`, `origin?`, `mipLevel?`): `void`

Defined in: [src/core/resource/gpu-texture-resource.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-texture-resource.ts#L76)

#### Parameters

##### data

`GPUAllowSharedBufferSource`

##### layout

`GPUTexelCopyBufferLayout`

##### size

`GPUExtent3DStrict`

##### origin?

`GPUOrigin3D` = `...`

##### mipLevel?

`number` = `0`

#### Returns

`void`
