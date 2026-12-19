[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-container](../README.md) / GltfImageSource

# Interface: GltfImageSource

Defined in: [src/asset/formats/gltf/gltf-container.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L40)

图片源：外部 URL 或内嵌字节

## Properties

### data

> **data**: `Uint8Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/asset/formats/gltf/gltf-container.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L49)

内嵌图片字节（data URI 或 bufferView），外部图片为 null

***

### index

> **index**: `number`

Defined in: [src/asset/formats/gltf/gltf-container.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L41)

***

### mimeType

> **mimeType**: `string` \| `null`

Defined in: [src/asset/formats/gltf/gltf-container.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L47)

***

### name

> **name**: `string`

Defined in: [src/asset/formats/gltf/gltf-container.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L42)

***

### resolvedUri

> **resolvedUri**: `string` \| `null`

Defined in: [src/asset/formats/gltf/gltf-container.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L46)

解析后的绝对 URL，bufferView / data URI 图片为 null

***

### uri

> **uri**: `string` \| `null`

Defined in: [src/asset/formats/gltf/gltf-container.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L44)

原始 uri（外部 URL / data URI），bufferView 图片为 null
