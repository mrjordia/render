[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-timer](../README.md) / GpgpuTimerConfig

# Interface: GpgpuTimerConfig

Defined in: [src/gpgpu/gpgpu-timer.ts:18](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-timer.ts#L18)

GPGPU 计时器配置。

## Properties

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-timer.ts:19](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-timer.ts#L19)

***

### reader?

> `optional` **reader?**: [`GpgpuTimestampReader`](../type-aliases/GpgpuTimestampReader.md)

Defined in: [src/gpgpu/gpgpu-timer.ts:21](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-timer.ts#L21)

时间戳读取实现（单测注入同步实现；默认 mapAsync）
