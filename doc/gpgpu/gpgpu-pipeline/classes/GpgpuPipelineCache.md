[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-pipeline](../README.md) / GpgpuPipelineCache

# Class: GpgpuPipelineCache

Defined in: [src/gpgpu/gpgpu-pipeline.ts:134](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L134)

计算管线缓存。

职责：
 - 用 `ShaderManager` 组装 WGSL（`#include` / `#ifdef` / 占位符）；
 - 按 `shaders + defines + entryPoint + workgroup + layout + constants` 去重；
 - 显式布局按描述 key 去重（多个管线共享同一套布局资源）；
 - 创建时把**源码**传给 `GPUComputePipelineResource`，并传入布局提供器，
   保证设备丢失恢复时 ShaderModule 与显式布局都能重建。

注意：workgroup 规模无法从管线反查，必须与着色器声明保持一致（此处只做上限校验）。

## Constructors

### Constructor

> **new GpgpuPipelineCache**(`config?`): `GpgpuPipelineCache`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L141)

#### Parameters

##### config?

[`GpgpuPipelineCacheConfig`](../interfaces/GpgpuPipelineCacheConfig.md) = `{}`

#### Returns

`GpgpuPipelineCache`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:135](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L135)

## Accessors

### layoutCount

#### Get Signature

> **get** **layoutCount**(): `number`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:152](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L152)

已创建的布局数量（按描述去重后）

##### Returns

`number`

***

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:147](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L147)

已缓存的管线数量

##### Returns

`number`

## Methods

### clear()

> **clear**(): `void`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:201](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L201)

释放全部管线与布局资源

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:217](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L217)

#### Returns

`void`

***

### get()

> **get**(`desc`): [`GpgpuComputePipeline`](GpgpuComputePipeline.md)

Defined in: [src/gpgpu/gpgpu-pipeline.ts:157](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L157)

取得（或创建）管线

#### Parameters

##### desc

[`GpgpuPipelineDesc`](../interfaces/GpgpuPipelineDesc.md)

#### Returns

[`GpgpuComputePipeline`](GpgpuComputePipeline.md)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:212](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L212)

手动重建全部布局与管线（设备恢复演练）。
顺序：先布局（group → pipeline layout），再管线（提供器会读取新布局）。

#### Returns

`void`
