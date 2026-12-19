[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-container](../README.md) / GltfParseOptions

# Interface: GltfParseOptions

Defined in: [src/asset/formats/gltf/gltf-container.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L34)

glTF 解析选项。

## Extends

- [`GltfContainerOptions`](GltfContainerOptions.md)

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/formats/gltf/gltf-container.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L26)

相对资源（.bin / 图片）的基准目录，默认从 glTF 文件 URL 推导

#### Inherited from

[`GltfContainerOptions`](GltfContainerOptions.md).[`baseUrl`](GltfContainerOptions.md#baseurl)

***

### extractImages?

> `optional` **extractImages?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-container.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L30)

是否提取图片源，默认 true

#### Inherited from

[`GltfContainerOptions`](GltfContainerOptions.md).[`extractImages`](GltfContainerOptions.md#extractimages)

***

### fetch?

> `optional` **fetch?**: [`GltfFetch`](../type-aliases/GltfFetch.md)

Defined in: [src/asset/formats/gltf/gltf-container.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L28)

自定义 fetch，便于测试或接入资源系统

#### Inherited from

[`GltfContainerOptions`](GltfContainerOptions.md).[`fetch`](GltfContainerOptions.md#fetch)

***

### sourceUri?

> `optional` **sourceUri?**: `string`

Defined in: [src/asset/formats/gltf/gltf-container.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L36)

原始 glTF / GLB 文件 URL
