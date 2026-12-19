[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-layout](../README.md) / createMaterialSamplerResource

# Function: createMaterialSamplerResource()

> **createMaterialSamplerResource**(`descriptor`): [`GPUSamplerResource`](../../../core/resource/gpu-sampler-resource/classes/GPUSamplerResource.md)

Defined in: [src/material/material-layout.ts:479](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L479)

创建材质自定义采样器 GPU 资源（按描述符创建，自动注册到 ResourceManager 以支持设备丢失恢复）。

## Parameters

### descriptor

`GPUSamplerDescriptor`

## Returns

[`GPUSamplerResource`](../../../core/resource/gpu-sampler-resource/classes/GPUSamplerResource.md)

## Remarks

资源所有权归调用方：不再使用时需调用 `ResourceManager.instance.release(resource)`。
