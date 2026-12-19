[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-skeleton-builder](../README.md) / GltfSkeletonBuildOptions

# Interface: GltfSkeletonBuildOptions

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L12)

glTF 骨骼构建选项。

## Properties

### maxBones?

> `optional` **maxBones?**: `number`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L14)

最大骨骼数量，默认 MAX_BONES；内部不会超过 MAX_BONES

***

### meshNodeIndex?

> `optional` **meshNodeIndex?**: `number`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L20)

蒙皮网格对应的 glTF node 索引。
用于把骨骼调色板转换到网格节点空间；不传时自动查找第一个使用该 skin 的 node。
传 -1 表示不进行网格节点空间补正。
