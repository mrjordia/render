[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [environment/sh9](../README.md) / packSh9ToVec4

# Function: packSh9ToVec4()

> **packSh9ToVec4**(`sh`): `Float32Array`

Defined in: [src/environment/sh9.ts:154](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/environment/sh9.ts#L154)

给 shader 用的 9 × vec4 打包（rgb + 1 个填充，便于直接 memcpy 到 UBO）。

## Parameters

### sh

`Float32Array`

## Returns

`Float32Array`
