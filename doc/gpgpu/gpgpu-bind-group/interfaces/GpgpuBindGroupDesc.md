[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-bind-group](../README.md) / GpgpuBindGroupDesc

# Interface: GpgpuBindGroupDesc

Defined in: [src/gpgpu/gpgpu-bind-group.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L53)

GPGPU 绑定组描述。

## Properties

### entries

> **entries**: [`GpgpuBindGroupEntry`](GpgpuBindGroupEntry.md)[]

Defined in: [src/gpgpu/gpgpu-bind-group.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L59)

***

### group?

> `optional` **group?**: `number`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L57)

group 索引（仅参与缓存键与调试标签）

***

### label?

> `optional` **label?**: `string`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L58)

***

### layout

> **layout**: `GPUBindGroupLayout`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L55)

目标布局（取自 `GpgpuComputePipeline.bindGroupLayout()` 或 `GpgpuBindingLayout`）
