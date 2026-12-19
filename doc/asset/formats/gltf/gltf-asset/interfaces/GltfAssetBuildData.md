[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-asset](../README.md) / GltfAssetBuildData

# Interface: GltfAssetBuildData

Defined in: [src/asset/formats/gltf/gltf-asset.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L39)

glTF 资产构建数据（解析后的资源集合）。

## Properties

### animationResults

> **animationResults**: [`GltfAnimationBuildResult`](../../gltf-animation-builder/interfaces/GltfAnimationBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L47)

***

### clipResources

> **clipResources**: [`AnimationClipResource`](../../gltf-resources/classes/AnimationClipResource.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L49)

***

### container

> **container**: [`GltfContainer`](../../gltf-container/interfaces/GltfContainer.md)

Defined in: [src/asset/formats/gltf/gltf-asset.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L41)

***

### defaultMaterial

> **defaultMaterial**: [`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/asset/formats/gltf/gltf-asset.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L45)

***

### geometries

> **geometries**: [`AbstractGeometry`](../../../../../geometry/abstract-geometry/classes/AbstractGeometry.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L43)

***

### materialOptions

> **materialOptions**: [`GltfMaterialBuildOptions`](../../gltf-material-builder/interfaces/GltfMaterialBuildOptions.md)

Defined in: [src/asset/formats/gltf/gltf-asset.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L50)

***

### materials

> **materials**: `Map`\<`number`, [`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)\>

Defined in: [src/asset/formats/gltf/gltf-asset.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L44)

***

### name?

> `optional` **name?**: `string`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L40)

***

### primitiveBindings

> **primitiveBindings**: `Map`\<`number`, [`GltfPrimitiveBinding`](GltfPrimitiveBinding.md)[]\>

Defined in: [src/asset/formats/gltf/gltf-asset.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L42)

***

### skeletonResources

> **skeletonResources**: [`SkeletonResource`](../../gltf-resources/classes/SkeletonResource.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L48)

***

### skeletonResults

> **skeletonResults**: [`GltfSkeletonBuildResult`](../../gltf-skeleton-builder/interfaces/GltfSkeletonBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L46)

***

### textureAssets?

> `optional` **textureAssets?**: `Map`\<[`AbstractTexture`](../../../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>, `number`\>

Defined in: [src/asset/formats/gltf/gltf-asset.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L53)

默认 ImageLoader 解析出的贴图依赖；key 为纹理，value 为引用次数

***

### textureResolver

> **textureResolver**: [`GltfTextureResolver`](../../gltf-material-builder/type-aliases/GltfTextureResolver.md)

Defined in: [src/asset/formats/gltf/gltf-asset.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L51)
