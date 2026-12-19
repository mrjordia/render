[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-readback](../README.md) / GpgpuReadbackOptions

# Interface: GpgpuReadbackOptions

Defined in: [src/gpgpu/gpgpu-readback.ts:32](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-readback.ts#L32)

GPGPU 回读选项。

## Properties

### key?

> `optional` **key?**: `string`

Defined in: [src/gpgpu/gpgpu-readback.ts:38](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-readback.ts#L38)

结果键：可通过 `latest(key)` 同步取最近一次结果

***

### offset?

> `optional` **offset?**: `number`

Defined in: [src/gpgpu/gpgpu-readback.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-readback.ts#L34)

源缓冲内的字节偏移（4 字节对齐），默认 0

***

### size?

> `optional` **size?**: `number`

Defined in: [src/gpgpu/gpgpu-readback.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-readback.ts#L36)

读取字节数（4 字节对齐），默认读取到末尾
