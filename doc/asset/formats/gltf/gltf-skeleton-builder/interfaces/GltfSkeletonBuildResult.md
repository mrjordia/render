[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-skeleton-builder](../README.md) / GltfSkeletonBuildResult

# Interface: GltfSkeletonBuildResult

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L24)

glTF 骨骼构建结果。

## Properties

### boneNodeIndices

> **boneNodeIndices**: `number`[]

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L32)

骨骼新索引 -> glTF node 索引

***

### jointRemap

> **jointRemap**: `Int32Array`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L28)

skin.joints 原索引 -> Skeleton.bones 新索引，-1 表示被裁剪/无效

***

### keptBoneCount

> **keptBoneCount**: `number`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L36)

***

### meshNodeIndex

> **meshNodeIndex**: `number`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L34)

用于确定骨骼空间的蒙皮网格 node 索引，-1 表示未指定

***

### nodeToBone

> **nodeToBone**: `Map`\<`number`, `number`\>

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L30)

glTF node 索引 -> 骨骼新索引

***

### originalBoneCount

> **originalBoneCount**: `number`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L35)

***

### skeleton

> **skeleton**: [`Skeleton`](../../../../../animation/skeleton/classes/Skeleton.md)

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L26)

***

### skinIndex

> **skinIndex**: `number`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L25)

***

### truncated

> **truncated**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L37)
