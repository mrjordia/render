[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/resource/gpu-pipeline-layout-resource](../README.md) / PipelineLayoutDescProvider

# Type Alias: PipelineLayoutDescProvider

> **PipelineLayoutDescProvider** = () => `GPUPipelineLayoutDescriptor`

Defined in: [src/core/resource/gpu-pipeline-layout-resource.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-pipeline-layout-resource.ts#L12)

管线布局描述提供器。

设备恢复时，若布局由其他资源构成（如 `GpgpuBindingLayout` 的 group 布局），
直接保存描述对象会持有旧设备的布局；用提供器可在重建时读取当前布局。

## Returns

`GPUPipelineLayoutDescriptor`
