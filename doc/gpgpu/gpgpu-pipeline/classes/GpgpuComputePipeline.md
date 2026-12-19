[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-pipeline](../README.md) / GpgpuComputePipeline

# Class: GpgpuComputePipeline

Defined in: [src/gpgpu/gpgpu-pipeline.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L43)

管线句柄：一次 `GpgpuPipelineCache.get()` 的结果。
持有底层 `GPUComputePipelineResource`（设备恢复时自动重建）。

## Constructors

### Constructor

> **new GpgpuComputePipeline**(`key`, `name`, `code`, `entryPoint`, `workgroupSize`, `resource`, `layout`): `GpgpuComputePipeline`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L53)

#### Parameters

##### key

`string`

##### name

`string`

##### code

`string`

##### entryPoint

`string`

##### workgroupSize

[`GpgpuWorkgroupSize`](../type-aliases/GpgpuWorkgroupSize.md)

##### resource

[`GPUComputePipelineResource`](../../../core/resource/gpu-compute-pipeline-resource/classes/GPUComputePipelineResource.md)

##### layout

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GpgpuBindingLayout`](../../gpgpu-bindings/classes/GpgpuBindingLayout.md)\>

#### Returns

`GpgpuComputePipeline`

## Properties

### code

> `readonly` **code**: `string`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L46)

***

### entryPoint

> `readonly` **entryPoint**: `string`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L47)

***

### key

> `readonly` **key**: `string`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L44)

***

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L45)

***

### workgroupSize

> `readonly` **workgroupSize**: [`GpgpuWorkgroupSize`](../type-aliases/GpgpuWorkgroupSize.md)

Defined in: [src/gpgpu/gpgpu-pipeline.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L48)

## Accessors

### bindGroupCount

#### Get Signature

> **get** **bindGroupCount**(): `number`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L86)

布局组数：显式布局按描述；auto 布局至少 1 组

##### Returns

`number`

***

### hasExplicitLayout

#### Get Signature

> **get** **hasExplicitLayout**(): `boolean`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L81)

是否使用显式布局（false 表示 `layout: 'auto'`）

##### Returns

`boolean`

***

### pipeline

#### Get Signature

> **get** **pipeline**(): `GPUComputePipeline`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L71)

##### Returns

`GPUComputePipeline`

***

### revision

#### Get Signature

> **get** **revision**(): `number`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L76)

资源版本号（设备恢复后自增）

##### Returns

`number`

## Methods

### bindGroupLayout()

> **bindGroupLayout**(`group?`): `GPUBindGroupLayout`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L94)

取得 `@group` 布局。
显式布局走 `GpgpuBindingLayout`；auto 布局向管线查询。

#### Parameters

##### group?

`number` = `0`

#### Returns

`GPUBindGroupLayout`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:104](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L104)

释放底层管线资源（布局由缓存统一持有并释放）

#### Returns

`void`

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:99](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-pipeline.ts#L99)

手动重建底层管线（设备恢复演练 / 布局变化后）

#### Returns

`void`
