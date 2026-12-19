[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-types](../README.md) / GltfCamera

# Interface: GltfCamera

Defined in: [src/asset/formats/gltf/gltf-types.ts:311](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L311)

glTF 相机（透视 / 正交二选一）。

## Extends

- [`GltfProperty`](GltfProperty.md)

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

### name?

> `optional` **name?**: `string`

Defined in: [src/asset/formats/gltf/gltf-types.ts:312](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L312)

***

### orthographic?

> `optional` **orthographic?**: [`GltfCameraOrthographic`](GltfCameraOrthographic.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:315](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L315)

***

### perspective?

> `optional` **perspective?**: [`GltfCameraPerspective`](GltfCameraPerspective.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:314](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L314)

***

### type

> **type**: `"perspective"` \| `"orthographic"`

Defined in: [src/asset/formats/gltf/gltf-types.ts:313](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L313)
