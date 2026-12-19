[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-types](../README.md) / GltfNode

# Interface: GltfNode

Defined in: [src/asset/formats/gltf/gltf-types.ts:114](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L114)

glTF 节点（局部变换 + 子节点 + 关联 mesh / skin / camera）。

## Extends

- [`GltfProperty`](GltfProperty.md)

## Properties

### camera?

> `optional` **camera?**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:116](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L116)

***

### children?

> `optional` **children?**: `number`[]

Defined in: [src/asset/formats/gltf/gltf-types.ts:117](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L117)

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

### matrix?

> `optional` **matrix?**: `number`[]

Defined in: [src/asset/formats/gltf/gltf-types.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L120)

***

### mesh?

> `optional` **mesh?**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L119)

***

### name?

> `optional` **name?**: `string`

Defined in: [src/asset/formats/gltf/gltf-types.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L115)

***

### rotation?

> `optional` **rotation?**: `number`[]

Defined in: [src/asset/formats/gltf/gltf-types.ts:121](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L121)

***

### scale?

> `optional` **scale?**: `number`[]

Defined in: [src/asset/formats/gltf/gltf-types.ts:122](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L122)

***

### skin?

> `optional` **skin?**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L118)

***

### translation?

> `optional` **translation?**: `number`[]

Defined in: [src/asset/formats/gltf/gltf-types.ts:123](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L123)

***

### weights?

> `optional` **weights?**: `number`[]

Defined in: [src/asset/formats/gltf/gltf-types.ts:124](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L124)
