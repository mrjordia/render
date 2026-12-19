[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-geometry-util](../README.md) / computeNormals

# Function: computeNormals()

> **computeNormals**(`positions`, `indices`, `vertexCount`): `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:6](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/formats/gltf/gltf-geometry-util.ts#L6)

根据三角形索引计算顶点法线（面积加权并归一化）

## Parameters

### positions

`Float32Array`

### indices

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

### vertexCount

`number`

## Returns

`Float32Array`
