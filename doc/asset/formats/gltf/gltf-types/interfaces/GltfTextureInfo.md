[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-types](../README.md) / GltfTextureInfo

# Interface: GltfTextureInfo

Defined in: [src/asset/formats/gltf/gltf-types.ts:233](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L233)

glTF 纹理引用（texture 索引 + texCoord）。

## Extends

- [`GltfProperty`](GltfProperty.md)

## Extended by

- [`GltfNormalTextureInfo`](GltfNormalTextureInfo.md)
- [`GltfOcclusionTextureInfo`](GltfOcclusionTextureInfo.md)

## Properties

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

### index

> **index**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:234](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L234)

***

### texCoord?

> `optional` **texCoord?**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:235](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L235)
