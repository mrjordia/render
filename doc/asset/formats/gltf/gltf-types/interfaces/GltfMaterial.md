[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-types](../README.md) / GltfMaterial

# Interface: GltfMaterial

Defined in: [src/asset/formats/gltf/gltf-types.ts:258](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L258)

glTF 材质（PBR + 各类纹理引用）。

## Extends

- [`GltfProperty`](GltfProperty.md)

## Properties

### alphaCutoff?

> `optional` **alphaCutoff?**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:266](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L266)

***

### alphaMode?

> `optional` **alphaMode?**: `"OPAQUE"` \| `"MASK"` \| `"BLEND"`

Defined in: [src/asset/formats/gltf/gltf-types.ts:265](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L265)

***

### doubleSided?

> `optional` **doubleSided?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-types.ts:267](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L267)

***

### emissiveFactor?

> `optional` **emissiveFactor?**: `number`[]

Defined in: [src/asset/formats/gltf/gltf-types.ts:264](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L264)

***

### emissiveTexture?

> `optional` **emissiveTexture?**: [`GltfTextureInfo`](GltfTextureInfo.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:263](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L263)

***

### extensions?

> `optional` **extensions?**: [`GltfExtensions`](../type-aliases/GltfExtensions.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L74)

#### Inherited from

[`GltfProperty`](GltfProperty.md).[`extensions`](GltfProperty.md#extensions)

***

### extras?

> `optional` **extras?**: `unknown`

Defined in: [src/asset/formats/gltf/gltf-types.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L75)

#### Inherited from

[`GltfProperty`](GltfProperty.md).[`extras`](GltfProperty.md#extras)

***

### name?

> `optional` **name?**: `string`

Defined in: [src/asset/formats/gltf/gltf-types.ts:259](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L259)

***

### normalTexture?

> `optional` **normalTexture?**: [`GltfNormalTextureInfo`](GltfNormalTextureInfo.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:261](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L261)

***

### occlusionTexture?

> `optional` **occlusionTexture?**: [`GltfOcclusionTextureInfo`](GltfOcclusionTextureInfo.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:262](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L262)

***

### pbrMetallicRoughness?

> `optional` **pbrMetallicRoughness?**: [`GltfPbrMetallicRoughness`](GltfPbrMetallicRoughness.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:260](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L260)
