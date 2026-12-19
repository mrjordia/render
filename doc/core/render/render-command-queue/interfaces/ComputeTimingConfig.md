[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/render-command-queue](../README.md) / ComputeTimingConfig

# Interface: ComputeTimingConfig

Defined in: [src/core/render/render-command-queue.ts:37](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/render-command-queue.ts#L37)

ComputePass 时间戳配置（GPU 计时）。
由 `GpgpuTimer.attach()` 注入；`submit()` 负责写入时间戳、resolve 与拷贝到暂存。

## Properties

### onSubmitted?

> `optional` **onSubmitted?**: () => `void`

Defined in: [src/core/render/render-command-queue.ts:46](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/render-command-queue.ts#L46)

`queue.submit()` 完成后回调（发起映射）

#### Returns

`void`

***

### querySet

> **querySet**: `GPUQuerySet`

Defined in: [src/core/render/render-command-queue.ts:40](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/render-command-queue.ts#L40)

***

### resolveBuffer

> **resolveBuffer**: `GPUBuffer`

Defined in: [src/core/render/render-command-queue.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/render-command-queue.ts#L42)

QUERY_RESOLVE | COPY_SRC

***

### stagingBuffer

> **stagingBuffer**: `GPUBuffer`

Defined in: [src/core/render/render-command-queue.ts:44](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/render-command-queue.ts#L44)

MAP_READ | COPY_DST

***

### timestampWrites

> **timestampWrites**: `GPUComputePassTimestampWrites`

Defined in: [src/core/render/render-command-queue.ts:39](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/render-command-queue.ts#L39)

`beginComputePass` 的 timestampWrites
