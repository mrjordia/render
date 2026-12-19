[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-material-builder](../README.md) / defaultTextureResolver

# Function: defaultTextureResolver()

> **defaultTextureResolver**(`_textureIndex`, `image`, `options`, `cacheKey`, `name`): `Promise`\<[`AbstractTexture`](../../../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:154](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-material-builder.ts#L154)

默认 glTF 纹理解析器：按图片数据创建/复用纹理，图片缺失时返回白色占位纹理。

## Parameters

### \_textureIndex

`number`

### image

[`GltfImageSource`](../../gltf-container/interfaces/GltfImageSource.md) \| `null`

图片源（data URI / bufferView / 外部 URL）

### options

`Partial`\<[`TextureCreateOptions`](../../../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>

纹理创建选项

### cacheKey

`string`

缓存键

### name

`string`

纹理名称

## Returns

`Promise`\<[`AbstractTexture`](../../../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

解析得到的纹理
