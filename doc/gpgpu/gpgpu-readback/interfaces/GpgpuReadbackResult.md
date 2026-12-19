[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-readback](../README.md) / GpgpuReadbackResult

# Interface: GpgpuReadbackResult

Defined in: [src/gpgpu/gpgpu-readback.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L42)

GPGPU 回读结果。

## Properties

### data

> **data**: `ArrayBuffer`

Defined in: [src/gpgpu/gpgpu-readback.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L45)

数据副本（与暂存缓冲已解除映射）

***

### frameId

> **frameId**: `number`

Defined in: [src/gpgpu/gpgpu-readback.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L47)

发起请求时记录的帧号

***

### key?

> `optional` **key?**: `string`

Defined in: [src/gpgpu/gpgpu-readback.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L43)
