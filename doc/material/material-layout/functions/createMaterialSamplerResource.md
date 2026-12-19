[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/material-layout](../README.md) / createMaterialSamplerResource

# Function: createMaterialSamplerResource()

> **createMaterialSamplerResource**(`descriptor`): [`GPUSamplerResource`](../../../core/resource/gpu-sampler-resource/classes/GPUSamplerResource.md)

Defined in: [src/material/material-layout.ts:479](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/material-layout.ts#L479)

创建材质自定义采样器 GPU 资源（按描述符创建，自动注册到 ResourceManager 以支持设备丢失恢复）。

## Parameters

### descriptor

`GPUSamplerDescriptor`

## Returns

[`GPUSamplerResource`](../../../core/resource/gpu-sampler-resource/classes/GPUSamplerResource.md)

## Remarks

资源所有权归调用方：不再使用时需调用 `ResourceManager.instance.release(resource)`。
