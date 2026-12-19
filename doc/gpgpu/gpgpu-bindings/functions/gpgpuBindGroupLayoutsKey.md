[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-bindings](../README.md) / gpgpuBindGroupLayoutsKey

# Function: gpgpuBindGroupLayoutsKey()

> **gpgpuBindGroupLayoutsKey**(`descs`): `string`

Defined in: [src/gpgpu/gpgpu-bindings.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L85)

布局集合的稳定键：可用于管线缓存去重。
只依赖描述内容（group / visibility / 各绑定参数），与对象实例无关。

## Parameters

### descs

[`GpgpuBindGroupLayoutDescs`](../type-aliases/GpgpuBindGroupLayoutDescs.md)

## Returns

`string`
