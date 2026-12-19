[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/hdr-texture](../README.md) / uploadHdrData

# Function: uploadHdrData()

> **uploadHdrData**(`texRes`, `options`): `void`

Defined in: [src/texture/hdr-texture.ts:114](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/hdr-texture.ts#L114)

把线性 float 数据写入纹理（16f 会先编码成 half）。

## Parameters

### texRes

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

### options

[`HdrTextureOptions`](../interfaces/HdrTextureOptions.md)

## Returns

`void`
