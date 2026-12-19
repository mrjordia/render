[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-job](../README.md) / GpgpuJob

# Class: GpgpuJob

Defined in: [src/gpgpu/gpgpu-job.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L45)

一次计算分发作业。

只负责把"管线 + 绑定 + 规模"转成 `ComputeDispatchCommand`；
不持有资源所有权（缓冲 / BindGroup 由调用方或 `GpgpuRunner` 管理）。

顺序约定：作业之间的依赖（如"平流 → 压力求解"）依赖**入队顺序**，
`GpgpuRunner` 先按 `order` 再按添加顺序排序；WebGPU 会在同一 ComputePass 内
为连续 dispatch 自动插入存储资源屏障。

## Constructors

### Constructor

> **new GpgpuJob**(`config`): `GpgpuJob`

Defined in: [src/gpgpu/gpgpu-job.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L55)

#### Parameters

##### config

[`GpgpuJobConfig`](../interfaces/GpgpuJobConfig.md)

#### Returns

`GpgpuJob`

## Properties

### enabled

> **enabled**: `boolean`

Defined in: [src/gpgpu/gpgpu-job.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L48)

***

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-job.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L46)

***

### order

> **order**: `number`

Defined in: [src/gpgpu/gpgpu-job.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L49)

***

### pipeline

> `readonly` **pipeline**: [`GpgpuComputePipeline`](../../gpgpu-pipeline/classes/GpgpuComputePipeline.md)

Defined in: [src/gpgpu/gpgpu-job.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L47)

## Accessors

### bindings

#### Get Signature

> **get** **bindings**(): readonly [`GpgpuJobBinding`](../interfaces/GpgpuJobBinding.md)[]

Defined in: [src/gpgpu/gpgpu-job.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L72)

##### Returns

readonly [`GpgpuJobBinding`](../interfaces/GpgpuJobBinding.md)[]

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-job.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L64)

##### Returns

`boolean`

***

### dispatch

#### Get Signature

> **get** **dispatch**(): [`GpgpuDispatch`](../../gpgpu-config/type-aliases/GpgpuDispatch.md)

Defined in: [src/gpgpu/gpgpu-job.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L68)

##### Returns

[`GpgpuDispatch`](../../gpgpu-config/type-aliases/GpgpuDispatch.md)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-job.ts:134](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L134)

#### Returns

`void`

***

### enqueue()

> **enqueue**(`queue`): `boolean`

Defined in: [src/gpgpu/gpgpu-job.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L90)

入队一次 dispatch。

#### Parameters

##### queue

[`RenderCommandQueue`](../../../core/render/render-command-queue/classes/RenderCommandQueue.md)

#### Returns

`boolean`

是否成功入队（禁用/销毁/规模为 0 时返回 false）

***

### setBindings()

> **setBindings**(`bindings`): `void`

Defined in: [src/gpgpu/gpgpu-job.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L82)

更新绑定组（Ping-Pong 每帧交换读写侧时使用）

#### Parameters

##### bindings

[`GpgpuJobBinding`](../interfaces/GpgpuJobBinding.md)[]

#### Returns

`void`

***

### setDispatch()

> **setDispatch**(`dispatch`): `void`

Defined in: [src/gpgpu/gpgpu-job.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L77)

更新 dispatch 规模（每帧网格变化时使用）

#### Parameters

##### dispatch

[`GpgpuDispatch`](../../gpgpu-config/type-aliases/GpgpuDispatch.md)

#### Returns

`void`
