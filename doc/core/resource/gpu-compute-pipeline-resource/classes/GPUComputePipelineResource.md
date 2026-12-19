[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/resource/gpu-compute-pipeline-resource](../README.md) / GPUComputePipelineResource

# Class: GPUComputePipelineResource

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L24)

`GPUComputePipeline` 资源封装。

## Extends

- [`AbstractResource`](../../abstract-resource/classes/AbstractResource.md)

## Constructors

### Constructor

> **new GPUComputePipelineResource**(`desc`, `shader?`, `layoutProvider?`): `GPUComputePipelineResource`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L40)

#### Parameters

##### desc

`GPUComputePipelineDescriptor`

管线描述符；首次创建直接使用其中的 module

##### shader?

[`ComputePipelineShaderSource`](../interfaces/ComputePipelineShaderSource.md)

可选着色器源码：提供后，设备恢复重建时用源码重建 module

##### layoutProvider?

() => `GPUPipelineLayout` \| `"auto"`

可选布局提供器：提供时优先于 `desc.layout`（首次创建与设备恢复重建都会求值）

#### Returns

`GPUComputePipelineResource`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`constructor`](../../abstract-resource/classes/AbstractResource.md#constructor)

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L26)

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

> `readonly` **type**: [`COMPUTE_PIPELINE`](../../../../constant/enumerations/RESOURCE_TYPE.md#compute_pipeline) = `RESOURCE_TYPE.COMPUTE_PIPELINE`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L25)

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`type`](../../abstract-resource/classes/AbstractResource.md#type)

## Accessors

### pipeline

#### Get Signature

> **get** **pipeline**(): `GPUComputePipeline`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L58)

##### Returns

`GPUComputePipeline`

***

### shaderSource

#### Get Signature

> **get** **shaderSource**(): [`ComputePipelineShaderSource`](../interfaces/ComputePipelineShaderSource.md) \| `undefined`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L54)

设备恢复用的着色器源码（未提供时为 undefined）

##### Returns

[`ComputePipelineShaderSource`](../interfaces/ComputePipelineShaderSource.md) \| `undefined`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L82)

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`destroy`](../../abstract-resource/classes/AbstractResource.md#destroy)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L88)

重建底层 GPU 资源。
CPU 资源（骨架、动画剪辑等）可实现为空操作；
需要异步恢复的资源（纹理重新下载等）可返回 Promise。

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`recreate`](../../abstract-resource/classes/AbstractResource.md#recreate)
