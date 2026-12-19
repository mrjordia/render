[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/resource/gpu-sampler-resource](../README.md) / GPUSamplerResource

# Class: GPUSamplerResource

Defined in: [src/core/resource/gpu-sampler-resource.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-sampler-resource.ts#L10)

`GPUSampler` 资源封装。

## Extends

- [`AbstractResource`](../../abstract-resource/classes/AbstractResource.md)

## Constructors

### Constructor

> **new GPUSamplerResource**(`desc`): `GPUSamplerResource`

Defined in: [src/core/resource/gpu-sampler-resource.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-sampler-resource.ts#L17)

#### Parameters

##### desc

`GPUSamplerDescriptor`

#### Returns

`GPUSamplerResource`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`constructor`](../../abstract-resource/classes/AbstractResource.md#constructor)

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/gpu-sampler-resource.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-sampler-resource.ts#L12)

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

> `readonly` **type**: [`SAMPLER`](../../../../constant/enumerations/RESOURCE_TYPE.md#sampler) = `RESOURCE_TYPE.SAMPLER`

Defined in: [src/core/resource/gpu-sampler-resource.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-sampler-resource.ts#L11)

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`type`](../../abstract-resource/classes/AbstractResource.md#type)

## Accessors

### sampler

#### Get Signature

> **get** **sampler**(): `GPUSampler`

Defined in: [src/core/resource/gpu-sampler-resource.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-sampler-resource.ts#L24)

##### Returns

`GPUSampler`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/resource/gpu-sampler-resource.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-sampler-resource.ts#L34)

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`destroy`](../../abstract-resource/classes/AbstractResource.md#destroy)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/core/resource/gpu-sampler-resource.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-sampler-resource.ts#L40)

重建底层 GPU 资源。
CPU 资源（骨架、动画剪辑等）可实现为空操作；
需要异步恢复的资源（纹理重新下载等）可返回 Promise。

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`recreate`](../../abstract-resource/classes/AbstractResource.md#recreate)
