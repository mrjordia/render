[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-skeleton-builder](../README.md) / GltfSkeletonBuildOptions

# Interface: GltfSkeletonBuildOptions

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:12](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-skeleton-builder.ts#L12)

glTF 骨骼构建选项。

## Properties

### maxBones?

> `optional` **maxBones?**: `number`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:14](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-skeleton-builder.ts#L14)

最大骨骼数量，默认 MAX_BONES；内部不会超过 MAX_BONES

***

### meshNodeIndex?

> `optional` **meshNodeIndex?**: `number`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:20](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-skeleton-builder.ts#L20)

蒙皮网格对应的 glTF node 索引。
用于把骨骼调色板转换到网格节点空间；不传时自动查找第一个使用该 skin 的 node。
传 -1 表示不进行网格节点空间补正。
