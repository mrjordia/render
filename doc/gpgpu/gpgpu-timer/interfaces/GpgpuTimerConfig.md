[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-timer](../README.md) / GpgpuTimerConfig

# Interface: GpgpuTimerConfig

Defined in: [src/gpgpu/gpgpu-timer.ts:18](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-timer.ts#L18)

GPGPU 计时器配置。

## Properties

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-timer.ts:19](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-timer.ts#L19)

***

### reader?

> `optional` **reader?**: [`GpgpuTimestampReader`](../type-aliases/GpgpuTimestampReader.md)

Defined in: [src/gpgpu/gpgpu-timer.ts:21](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-timer.ts#L21)

时间戳读取实现（单测注入同步实现；默认 mapAsync）
