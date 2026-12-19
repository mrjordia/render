[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command-queue](../README.md) / ComputeTimingConfig

# Interface: ComputeTimingConfig

Defined in: [src/core/render/render-command-queue.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command-queue.ts#L37)

ComputePass 时间戳配置（GPU 计时）。
由 `GpgpuTimer.attach()` 注入；`submit()` 负责写入时间戳、resolve 与拷贝到暂存。

## Properties

### onSubmitted?

> `optional` **onSubmitted?**: () => `void`

Defined in: [src/core/render/render-command-queue.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command-queue.ts#L46)

`queue.submit()` 完成后回调（发起映射）

#### Returns

`void`

***

### querySet

> **querySet**: `GPUQuerySet`

Defined in: [src/core/render/render-command-queue.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command-queue.ts#L40)

***

### resolveBuffer

> **resolveBuffer**: `GPUBuffer`

Defined in: [src/core/render/render-command-queue.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command-queue.ts#L42)

QUERY_RESOLVE | COPY_SRC

***

### stagingBuffer

> **stagingBuffer**: `GPUBuffer`

Defined in: [src/core/render/render-command-queue.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command-queue.ts#L44)

MAP_READ | COPY_DST

***

### timestampWrites

> **timestampWrites**: `GPUComputePassTimestampWrites`

Defined in: [src/core/render/render-command-queue.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command-queue.ts#L39)

`beginComputePass` 的 timestampWrites
