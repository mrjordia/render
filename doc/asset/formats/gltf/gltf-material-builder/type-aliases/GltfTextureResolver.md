[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-material-builder](../README.md) / GltfTextureResolver

# Type Alias: GltfTextureResolver

> **GltfTextureResolver** = (`textureIndex`, `image`, `options`, `cacheKey`, `name`) => `Promise`\<[`AbstractTexture`](../../../../../texture/abstract-texture/classes/AbstractTexture.md)\>

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-material-builder.ts#L21)

glTF 纹理解析函数：按 image / 选项创建或复用纹理。

## Parameters

### textureIndex

`number`

### image

[`GltfImageSource`](../../gltf-container/interfaces/GltfImageSource.md) \| `null`

### options

`Partial`\<[`TextureCreateOptions`](../../../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>

### cacheKey

`string`

### name

`string`

## Returns

`Promise`\<[`AbstractTexture`](../../../../../texture/abstract-texture/classes/AbstractTexture.md)\>
