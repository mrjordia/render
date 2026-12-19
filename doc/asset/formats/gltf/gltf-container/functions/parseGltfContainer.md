[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-container](../README.md) / parseGltfContainer

# Function: parseGltfContainer()

> **parseGltfContainer**(`buffer`, `options?`): `Promise`\<[`GltfContainer`](../interfaces/GltfContainer.md)\>

Defined in: [src/asset/formats/gltf/gltf-container.ts:366](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-container.ts#L366)

解析已经读取到内存的 glTF / GLB 数据。
外部 .bin 与 data URI 缓冲会在该函数内异步加载完成。

## Parameters

### buffer

`ArrayBuffer`

### options?

[`GltfParseOptions`](../interfaces/GltfParseOptions.md) = `{}`

## Returns

`Promise`\<[`GltfContainer`](../interfaces/GltfContainer.md)\>
