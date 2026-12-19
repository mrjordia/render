[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-container](../README.md) / GltfContainer

# Interface: GltfContainer

Defined in: [src/asset/formats/gltf/gltf-container.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L53)

glTF 容器（解析后的 buffer / 访问器 / 图片等数据）。

## Properties

### baseUrl

> **baseUrl**: `string`

Defined in: [src/asset/formats/gltf/gltf-container.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L60)

资源基准目录

***

### binChunk

> **binChunk**: `ArrayBuffer` \| `null`

Defined in: [src/asset/formats/gltf/gltf-container.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L65)

GLB 的 BIN chunk，普通 .gltf 为 null

***

### buffers

> **buffers**: `ArrayBuffer`[]

Defined in: [src/asset/formats/gltf/gltf-container.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L56)

按 glTF buffers 索引对齐的二进制数据

***

### images

> **images**: [`GltfImageSource`](GltfImageSource.md)[]

Defined in: [src/asset/formats/gltf/gltf-container.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L58)

按 glTF images 索引对齐的图片源

***

### isGLB

> **isGLB**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-container.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L63)

***

### json

> **json**: [`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

Defined in: [src/asset/formats/gltf/gltf-container.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L54)

***

### sourceUri

> **sourceUri**: `string`

Defined in: [src/asset/formats/gltf/gltf-container.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L62)

glTF / GLB 文件 URL
