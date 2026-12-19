[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-geometry-util](../README.md) / convertToTriangleList

# Function: convertToTriangleList()

> **convertToTriangleList**(`indices`, `mode`): `Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-util.ts#L92)

将 glTF primitive 拓扑转换为三角形列表。
不支持的点/线拓扑返回 null。

## Parameters

### indices

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

### mode

[`GLTF_PRIMITIVE_MODE`](../../gltf-types/enumerations/GLTF_PRIMITIVE_MODE.md)

## Returns

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\> \| `null`
