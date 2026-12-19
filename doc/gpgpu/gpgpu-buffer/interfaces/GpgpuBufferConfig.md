[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-buffer](../README.md) / GpgpuBufferConfig

# Interface: GpgpuBufferConfig

Defined in: [src/gpgpu/gpgpu-buffer.ts:11](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-buffer.ts#L11)

GPGPU 缓冲配置。

## Properties

### capacity?

> `optional` **capacity?**: `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:17](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-buffer.ts#L17)

初始容量（元素个数），按 2 倍增长；默认取初始数据所需容量，最少 1

***

### data?

> `optional` **data?**: `ArrayBufferView`\<`ArrayBufferLike`\>

Defined in: [src/gpgpu/gpgpu-buffer.ts:21](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-buffer.ts#L21)

初始数据（可选；长度不得超过 `capacity * stride`，且为 4 字节的倍数）

***

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-buffer.ts:13](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-buffer.ts#L13)

调试标签（会写入 GPUBuffer.label）

***

### stride

> **stride**: `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:15](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-buffer.ts#L15)

单个元素的字节数（必须 > 0 且为 4 的倍数）

***

### usage?

> `optional` **usage?**: `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:19](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-buffer.ts#L19)

完整用途覆盖；省略时为 `STORAGE | COPY_DST | COPY_SRC`
