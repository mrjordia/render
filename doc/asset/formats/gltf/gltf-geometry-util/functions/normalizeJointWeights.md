[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-geometry-util](../README.md) / normalizeJointWeights

# Function: normalizeJointWeights()

> **normalizeJointWeights**(`rawJoints`, `rawWeights`, `vertexCount`, `jointRemap?`): [`NormalizedJointWeightsResult`](../interfaces/NormalizedJointWeightsResult.md)

Defined in: [src/asset/formats/gltf/gltf-geometry-util.ts:156](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-geometry-util.ts#L156)

归一化 4 骨骼权重，并可通过 jointRemap 重映射骨骼索引。
jointRemap[oldIndex] < 0 表示该骨骼已被裁剪，对应权重会被丢弃。

## Parameters

### rawJoints

`Uint32Array`

### rawWeights

`Float32Array`

### vertexCount

`number`

### jointRemap?

`Int32Array`\<`ArrayBufferLike`\> \| `null` = `null`

## Returns

[`NormalizedJointWeightsResult`](../interfaces/NormalizedJointWeightsResult.md)
