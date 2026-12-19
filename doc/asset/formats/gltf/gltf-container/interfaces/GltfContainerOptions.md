[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-container](../README.md) / GltfContainerOptions

# Interface: GltfContainerOptions

Defined in: [src/asset/formats/gltf/gltf-container.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L24)

glTF 容器选项。

## Extended by

- [`GltfParseOptions`](GltfParseOptions.md)

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/formats/gltf/gltf-container.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L26)

相对资源（.bin / 图片）的基准目录，默认从 glTF 文件 URL 推导

***

### extractImages?

> `optional` **extractImages?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-container.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L30)

是否提取图片源，默认 true

***

### fetch?

> `optional` **fetch?**: [`GltfFetch`](../type-aliases/GltfFetch.md)

Defined in: [src/asset/formats/gltf/gltf-container.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L28)

自定义 fetch，便于测试或接入资源系统
