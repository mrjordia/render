[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-timer](../README.md) / GpgpuTimerConfig

# Interface: GpgpuTimerConfig

Defined in: [src/gpgpu/gpgpu-timer.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L18)

GPGPU 计时器配置。

## Properties

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-timer.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L19)

***

### reader?

> `optional` **reader?**: [`GpgpuTimestampReader`](../type-aliases/GpgpuTimestampReader.md)

Defined in: [src/gpgpu/gpgpu-timer.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L21)

时间戳读取实现（单测注入同步实现；默认 mapAsync）
