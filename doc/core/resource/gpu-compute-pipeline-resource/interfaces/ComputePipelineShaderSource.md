[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/resource/gpu-compute-pipeline-resource](../README.md) / ComputePipelineShaderSource

# Interface: ComputePipelineShaderSource

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L13)

计算管线的着色器来源。

设备丢失恢复时必须**重新创建** `GPUShaderModule`：模块与创建设备绑定，
旧设备的模块不能用于新设备。提供 `code` 时 `recreate()` 会重建模块；
未提供时沿用描述符里传入的 module（仅适用于不跨设备重建的场景）。

## Properties

### code

> **code**: `string`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L15)

WGSL 源码

***

### label?

> `optional` **label?**: `string`

Defined in: [src/core/resource/gpu-compute-pipeline-resource.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-compute-pipeline-resource.ts#L17)

调试标签
