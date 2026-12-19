[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-job](../README.md) / GpgpuJobConfig

# Interface: GpgpuJobConfig

Defined in: [src/gpgpu/gpgpu-job.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L22)

GPGPU 作业配置。

## Properties

### bindings?

> `optional` **bindings?**: [`GpgpuJobBinding`](GpgpuJobBinding.md)[]

Defined in: [src/gpgpu/gpgpu-job.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L27)

绑定组；也可在入队前通过 `setBindings()` 更新

***

### dispatch

> **dispatch**: [`GpgpuDispatch`](../../gpgpu-config/type-aliases/GpgpuDispatch.md)

Defined in: [src/gpgpu/gpgpu-job.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L29)

固定规模（线程组数）或间接参数

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/gpgpu/gpgpu-job.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L32)

***

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-job.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L24)

调试标签

***

### order?

> `optional` **order?**: `number`

Defined in: [src/gpgpu/gpgpu-job.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L31)

同帧执行顺序（升序），默认 0

***

### pipeline

> **pipeline**: [`GpgpuComputePipeline`](../../gpgpu-pipeline/classes/GpgpuComputePipeline.md)

Defined in: [src/gpgpu/gpgpu-job.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-job.ts#L25)
