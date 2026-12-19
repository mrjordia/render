[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-types](../README.md) / GltfPrimitive

# Interface: GltfPrimitive

Defined in: [src/asset/formats/gltf/gltf-types.ts:179](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L179)

glTF 图元（属性 + 索引 + 材质 + 拓扑）。

## Extends

- [`GltfProperty`](GltfProperty.md)

## Properties

### attributes

> **attributes**: `Record`\<`string`, `number`\>

Defined in: [src/asset/formats/gltf/gltf-types.ts:181](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L181)

属性名 -> accessor 索引，例如 POSITION / NORMAL / TEXCOORD_0 / JOINTS_0 / WEIGHTS_0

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

### indices?

> `optional` **indices?**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:182](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L182)

***

### material?

> `optional` **material?**: `number`

Defined in: [src/asset/formats/gltf/gltf-types.ts:183](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L183)

***

### mode?

> `optional` **mode?**: [`GLTF_PRIMITIVE_MODE`](../enumerations/GLTF_PRIMITIVE_MODE.md)

Defined in: [src/asset/formats/gltf/gltf-types.ts:184](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L184)

***

### targets?

> `optional` **targets?**: `Record`\<`string`, `number`\>[]

Defined in: [src/asset/formats/gltf/gltf-types.ts:185](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-types.ts#L185)
