[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-job](../README.md) / GpgpuJobBinding

# Interface: GpgpuJobBinding

Defined in: [src/gpgpu/gpgpu-job.ts:13](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-job.ts#L13)

GPGPU 作业绑定。

## Properties

### bindGroup

> **bindGroup**: `GPUBindGroup`

Defined in: [src/gpgpu/gpgpu-job.ts:16](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-job.ts#L16)

***

### dynamicOffsets?

> `optional` **dynamicOffsets?**: readonly `number`[]

Defined in: [src/gpgpu/gpgpu-job.ts:18](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-job.ts#L18)

动态偏移（布局中 `hasDynamicOffset` 的绑定）

***

### group?

> `optional` **group?**: `number`

Defined in: [src/gpgpu/gpgpu-job.ts:15](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-job.ts#L15)

`@group` 索引，默认 0
