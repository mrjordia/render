[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-types](../README.md) / GltfAnimationSampler

# Interface: GltfAnimationSampler

Defined in: [src/asset/formats/gltf/gltf-types.ts:219](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L219)

glTF 动画采样器（输入时间 + 输出值 + 插值）。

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

### input

> **input**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:220](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L220)

***

### interpolation?

> `optional` **interpolation?**: [`GLTF_INTERPOLATION`](../enumerations/GLTF_INTERPOLATION.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:222](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L222)

***

### output

> **output**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:221](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L221)
