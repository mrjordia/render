[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-container](../README.md) / GltfParseOptions

# Interface: GltfParseOptions

Defined in: [src/asset/formats/gltf/gltf-container.ts:34](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/formats/gltf/gltf-container.ts#L34)

glTF 解析选项。

## Extends

- [`GltfContainerOptions`](GltfContainerOptions.md)

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/formats/gltf/gltf-container.ts:26](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/formats/gltf/gltf-container.ts#L26)

相对资源（.bin / 图片）的基准目录，默认从 glTF 文件 URL 推导

#### Inherited from

[`GltfContainerOptions`](GltfContainerOptions.md).[`baseUrl`](GltfContainerOptions.md#baseurl)

***

### extractImages?

> `optional` **extractImages?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-container.ts:30](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/formats/gltf/gltf-container.ts#L30)

是否提取图片源，默认 true

#### Inherited from

[`GltfContainerOptions`](GltfContainerOptions.md).[`extractImages`](GltfContainerOptions.md#extractimages)

***

### fetch?

> `optional` **fetch?**: [`GltfFetch`](../type-aliases/GltfFetch.md)

Defined in: [src/asset/formats/gltf/gltf-container.ts:28](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/formats/gltf/gltf-container.ts#L28)

自定义 fetch，便于测试或接入资源系统

#### Inherited from

[`GltfContainerOptions`](GltfContainerOptions.md).[`fetch`](GltfContainerOptions.md#fetch)

***

### sourceUri?

> `optional` **sourceUri?**: `string`

Defined in: [src/asset/formats/gltf/gltf-container.ts:36](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/formats/gltf/gltf-container.ts#L36)

原始 glTF / GLB 文件 URL
