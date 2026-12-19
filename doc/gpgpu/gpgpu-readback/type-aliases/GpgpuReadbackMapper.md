[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-readback](../README.md) / GpgpuReadbackMapper

# Type Alias: GpgpuReadbackMapper

> **GpgpuReadbackMapper** = (`buffer`, `byteLength`) => `ArrayBuffer` \| `Promise`\<`ArrayBuffer`\>

Defined in: [src/gpgpu/gpgpu-readback.ts:17](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-readback.ts#L17)

缓冲映射实现。
默认使用 `mapAsync(READ)`；单测可注入同步实现，避免异步断言。

## Parameters

### buffer

`GPUBuffer`

### byteLength

`number`

## Returns

`ArrayBuffer` \| `Promise`\<`ArrayBuffer`\>
