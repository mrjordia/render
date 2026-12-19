[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-compute-component](../README.md) / GpgpuComputeComponentConfig

# Interface: GpgpuComputeComponentConfig

Defined in: [src/gpgpu/gpgpu-compute-component.ts:7](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L7)

GPGPU 计算组件配置。

## Properties

### autoPlay?

> `optional` **autoPlay?**: `boolean`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L12)

是否自动开始（默认 true）

***

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L8)

***

### ownsRunner?

> `optional` **ownsRunner?**: `boolean`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L14)

是否由组件负责销毁 runner（默认 true）

***

### runner

> **runner**: [`GpgpuRunner`](../../gpgpu-runner/classes/GpgpuRunner.md)

Defined in: [src/gpgpu/gpgpu-compute-component.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L10)

由组件驱动的运行器
