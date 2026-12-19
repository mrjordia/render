[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-texture](../README.md) / GpgpuTextureConfig

# Interface: GpgpuTextureConfig

Defined in: [src/gpgpu/gpgpu-texture.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L10)

GPGPU 纹理配置。

## Properties

### depthOrArrayLayers?

> `optional` **depthOrArrayLayers?**: `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L18)

层数 / 深度，默认 1

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/gpgpu/gpgpu-texture.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L16)

必须是 storage 可用格式（校验见 `GpgpuLimits.validateStorageTextureFormat`）

***

### height

> **height**: `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L14)

***

### mipLevelCount?

> `optional` **mipLevelCount?**: `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L20)

mip 级数，默认 1

***

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-texture.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L12)

调试标签

***

### usage?

> `optional` **usage?**: `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L22)

完整用途覆盖；省略时默认包含 STORAGE_BINDING（计算输出）与 TEXTURE_BINDING（采样）

***

### width

> **width**: `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L13)
