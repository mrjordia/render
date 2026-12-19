[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-bindings](../README.md) / GpgpuBufferBindingLayout

# Interface: GpgpuBufferBindingLayout

Defined in: [src/gpgpu/gpgpu-bindings.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L10)

storage 缓冲在布局里的类型：`storage` = read_write，`read-only-storage` = read

## Properties

### binding

> **binding**: `number`

Defined in: [src/gpgpu/gpgpu-bindings.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L11)

***

### bufferType

> **bufferType**: `GPUBufferBindingType`

Defined in: [src/gpgpu/gpgpu-bindings.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L13)

***

### hasDynamicOffset?

> `optional` **hasDynamicOffset?**: `boolean`

Defined in: [src/gpgpu/gpgpu-bindings.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L14)

***

### kind

> **kind**: `"buffer"`

Defined in: [src/gpgpu/gpgpu-bindings.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L12)

***

### minBindingSize?

> `optional` **minBindingSize?**: `number`

Defined in: [src/gpgpu/gpgpu-bindings.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L16)

最小绑定字节数（提供时会做上限校验）
