[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-bindings](../README.md) / GpgpuStorageTextureBindingLayout

# Interface: GpgpuStorageTextureBindingLayout

Defined in: [src/gpgpu/gpgpu-bindings.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L29)

GPGPU 存储纹理绑定布局。

## Properties

### access?

> `optional` **access?**: `GPUStorageTextureAccess`

Defined in: [src/gpgpu/gpgpu-bindings.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L32)

***

### binding

> **binding**: `number`

Defined in: [src/gpgpu/gpgpu-bindings.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L30)

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/gpgpu/gpgpu-bindings.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L34)

必须是 storage 可用格式（构造时校验）

***

### kind

> **kind**: `"storage-texture"`

Defined in: [src/gpgpu/gpgpu-bindings.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L31)

***

### viewDimension?

> `optional` **viewDimension?**: `GPUTextureViewDimension`

Defined in: [src/gpgpu/gpgpu-bindings.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L35)
