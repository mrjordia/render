[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-readback](../README.md) / GpgpuReadbackMapper

# Type Alias: GpgpuReadbackMapper

> **GpgpuReadbackMapper** = (`buffer`, `byteLength`) => `ArrayBuffer` \| `Promise`\<`ArrayBuffer`\>

Defined in: [src/gpgpu/gpgpu-readback.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L17)

缓冲映射实现。
默认使用 `mapAsync(READ)`；单测可注入同步实现，避免异步断言。

## Parameters

### buffer

`GPUBuffer`

### byteLength

`number`

## Returns

`ArrayBuffer` \| `Promise`\<`ArrayBuffer`\>
