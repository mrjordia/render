[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/hdr-cube-texture](../README.md) / uploadCubeMips

# Function: uploadCubeMips()

> **uploadCubeMips**(`texRes`, `options`): `void`

Defined in: [src/texture/hdr-cube-texture.ts:132](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-cube-texture.ts#L132)

逐 mip / 逐面上传（cube 的 face 通过 `origin.z` 指定）。

## Parameters

### texRes

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

### options

[`HdrCubeTextureOptions`](../interfaces/HdrCubeTextureOptions.md)

## Returns

`void`
