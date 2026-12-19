[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-pipeline](../README.md) / GpgpuPipelineDesc

# Interface: GpgpuPipelineDesc

Defined in: [src/gpgpu/gpgpu-pipeline.ts:16](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-pipeline.ts#L16)

GPGPU 计算管线描述。

## Properties

### constants?

> `optional` **constants?**: `Record`\<`string`, `number`\>

Defined in: [src/gpgpu/gpgpu-pipeline.ts:30](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-pipeline.ts#L30)

pipeline-overridable constants

***

### defines?

> `optional` **defines?**: `string`[]

Defined in: [src/gpgpu/gpgpu-pipeline.ts:22](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-pipeline.ts#L22)

预处理宏（配合 `#ifdef`）

***

### entryPoint?

> `optional` **entryPoint?**: `string`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:24](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-pipeline.ts#L24)

入口函数名，默认 `computeMain`

***

### layout?

> `optional` **layout?**: [`GpgpuBindGroupLayoutDescs`](../../gpgpu-bindings/type-aliases/GpgpuBindGroupLayoutDescs.md)

Defined in: [src/gpgpu/gpgpu-pipeline.ts:26](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-pipeline.ts#L26)

声明式绑定布局；省略时使用 `layout: 'auto'`

***

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-pipeline.ts:18](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-pipeline.ts#L18)

调试标签

***

### shaders

> **shaders**: `string`[]

Defined in: [src/gpgpu/gpgpu-pipeline.ts:20](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-pipeline.ts#L20)

`ShaderLibrary` 键，按顺序拼接（支持 `#include`）

***

### workgroupSize?

> `optional` **workgroupSize?**: [`GpgpuWorkgroupSize`](../type-aliases/GpgpuWorkgroupSize.md)

Defined in: [src/gpgpu/gpgpu-pipeline.ts:28](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-pipeline.ts#L28)

workgroup 规模，默认 `[64, 1, 1]`；创建前按设备限额校验
