[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-bind-group](../README.md) / GpgpuBufferBindingValue

# Interface: GpgpuBufferBindingValue

Defined in: [src/gpgpu/gpgpu-bind-group.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L9)

GPGPU 缓冲绑定值。

## Properties

### buffer

> **buffer**: [`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)

Defined in: [src/gpgpu/gpgpu-bind-group.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L11)

***

### kind

> **kind**: `"buffer"`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L10)

***

### offset?

> `optional` **offset?**: `number`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L13)

字节偏移（必须是 4 的倍数）

***

### size?

> `optional` **size?**: `number`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L15)

绑定字节数；省略时使用缓冲剩余长度
