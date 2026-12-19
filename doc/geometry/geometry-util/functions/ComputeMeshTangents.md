[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/geometry-util](../README.md) / ComputeMeshTangents

# Function: ComputeMeshTangents()

> **ComputeMeshTangents**(`positions`, `uvs`, `indices`, `vertexCount`, `out`): `void`

Defined in: [src/geometry/geometry-util.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/geometry-util.ts#L12)

由位置 / UV / 索引计算每顶点切线（带符号的 vec4 切线，供法线贴图使用）。

## Parameters

### positions

`Float32Array`

顶点位置（xyz）

### uvs

`Float32Array`

顶点 UV（uv）

### indices

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

三角形索引

### vertexCount

`number`

顶点数

### out

`Float32Array`

输出切线缓冲（每顶点 4 个 float：xyz + handedness）

## Returns

`void`
