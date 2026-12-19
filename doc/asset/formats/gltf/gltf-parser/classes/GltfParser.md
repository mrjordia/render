[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-parser](../README.md) / GltfParser

# Class: GltfParser

Defined in: [src/asset/formats/gltf/gltf-parser.ts:51](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/formats/gltf/gltf-parser.ts#L51)

glTF/GLB 纯解析器。

不包含缓存、引用计数、AssetStore 逻辑；GltfLoader / GltfModelLoader 负责编排。

## Constructors

### Constructor

> **new GltfParser**(): `GltfParser`

#### Returns

`GltfParser`

## Methods

### parse()

> **parse**(`url`, `options?`): `Promise`\<[`GltfAssetResource`](../../gltf-asset/classes/GltfAssetResource.md)\>

Defined in: [src/asset/formats/gltf/gltf-parser.ts:52](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/formats/gltf/gltf-parser.ts#L52)

#### Parameters

##### url

`string`

##### options?

[`GltfParserOptions`](../interfaces/GltfParserOptions.md) = `{}`

#### Returns

`Promise`\<[`GltfAssetResource`](../../gltf-asset/classes/GltfAssetResource.md)\>
