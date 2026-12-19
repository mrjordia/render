[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [texture/hdr-texture](../README.md) / uploadHdrData

# Function: uploadHdrData()

> **uploadHdrData**(`texRes`, `options`): `void`

Defined in: [src/texture/hdr-texture.ts:114](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/hdr-texture.ts#L114)

把线性 float 数据写入纹理（16f 会先编码成 half）。

## Parameters

### texRes

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

### options

[`HdrTextureOptions`](../interfaces/HdrTextureOptions.md)

## Returns

`void`
