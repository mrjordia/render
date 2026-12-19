[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-readback](../README.md) / GpgpuReadbackResult

# Interface: GpgpuReadbackResult

Defined in: [src/gpgpu/gpgpu-readback.ts:42](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-readback.ts#L42)

GPGPU 回读结果。

## Properties

### data

> **data**: `ArrayBuffer`

Defined in: [src/gpgpu/gpgpu-readback.ts:45](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-readback.ts#L45)

数据副本（与暂存缓冲已解除映射）

***

### frameId

> **frameId**: `number`

Defined in: [src/gpgpu/gpgpu-readback.ts:47](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-readback.ts#L47)

发起请求时记录的帧号

***

### key?

> `optional` **key?**: `string`

Defined in: [src/gpgpu/gpgpu-readback.ts:43](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-readback.ts#L43)
