[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-geometry-util](../README.md) / NormalizedJointWeightsResult

# Interface: NormalizedJointWeightsResult

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:142](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-util.ts#L142)

归一化后的关节权重结果。

## Properties

### boneIndices

> **boneIndices**: `Uint8Array`\<`ArrayBufferLike`\> \| `Uint16Array`\<`ArrayBufferLike`\>

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:143](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-util.ts#L143)

***

### boneWeights

> **boneWeights**: `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:144](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-util.ts#L144)

***

### droppedInfluenceCount

> **droppedInfluenceCount**: `number`

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:149](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-util.ts#L149)

被丢弃的无效影响数量

***

### fallbackVertexCount

> **fallbackVertexCount**: `number`

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:147](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-util.ts#L147)

权重全为 0 或无有效关节、已回退到单关节的顶点数

***

### maxJointIndex

> **maxJointIndex**: `number`

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:145](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-util.ts#L145)
