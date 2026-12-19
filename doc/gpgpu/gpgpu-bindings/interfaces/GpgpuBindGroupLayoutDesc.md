[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-bindings](../README.md) / GpgpuBindGroupLayoutDesc

# Interface: GpgpuBindGroupLayoutDesc

Defined in: [src/gpgpu/gpgpu-bindings.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L56)

单个 `@group` 的布局描述。
`group` 必须从 0 开始连续（`GPUPipelineLayoutDescriptor.bindGroupLayouts` 的下标即 group 索引）。

## Properties

### entries

> **entries**: [`GpgpuBindingLayoutEntry`](../type-aliases/GpgpuBindingLayoutEntry.md)[]

Defined in: [src/gpgpu/gpgpu-bindings.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L61)

***

### group

> **group**: `number`

Defined in: [src/gpgpu/gpgpu-bindings.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L57)

***

### label?

> `optional` **label?**: `string`

Defined in: [src/gpgpu/gpgpu-bindings.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L58)

***

### visibility?

> `optional` **visibility?**: `number`

Defined in: [src/gpgpu/gpgpu-bindings.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L60)

默认 `GPUShaderStage.COMPUTE`
