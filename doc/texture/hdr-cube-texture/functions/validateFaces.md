[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/hdr-cube-texture](../README.md) / validateFaces

# Function: validateFaces()

> **validateFaces**(`options`): `void`

Defined in: [src/texture/hdr-cube-texture.ts:108](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/hdr-cube-texture.ts#L108)

校验 mip / face / 数据长度是否自洽（提前暴露构建错误，而不是让 GPU 读越界）。

## Parameters

### options

[`HdrCubeTextureOptions`](../interfaces/HdrCubeTextureOptions.md)

## Returns

`void`
