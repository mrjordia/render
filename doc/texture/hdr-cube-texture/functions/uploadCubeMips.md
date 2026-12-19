[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [texture/hdr-cube-texture](../README.md) / uploadCubeMips

# Function: uploadCubeMips()

> **uploadCubeMips**(`texRes`, `options`): `void`

Defined in: [src/texture/hdr-cube-texture.ts:132](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/hdr-cube-texture.ts#L132)

逐 mip / 逐面上传（cube 的 face 通过 `origin.z` 指定）。

## Parameters

### texRes

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

### options

[`HdrCubeTextureOptions`](../interfaces/HdrCubeTextureOptions.md)

## Returns

`void`
