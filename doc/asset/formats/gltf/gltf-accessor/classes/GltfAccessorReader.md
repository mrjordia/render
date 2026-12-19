[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-accessor](../README.md) / GltfAccessorReader

# Class: GltfAccessorReader

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:159](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L159)

glTF Accessor 读取器。
负责把 accessor + bufferView + buffer 解码为 TypedArray，
支持 byteStride、normalized、sparse，并缓存解码结果。

## Constructors

### Constructor

> **new GltfAccessorReader**(`json`, `buffers`, `options?`): `GltfAccessorReader`

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:167](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L167)

#### Parameters

##### json

[`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

##### buffers

`ArrayBuffer`[]

##### options?

[`GltfAccessorReaderOptions`](../interfaces/GltfAccessorReaderOptions.md) = `{}`

#### Returns

`GltfAccessorReader`

## Accessors

### accessorCount

#### Get Signature

> **get** **accessorCount**(): `number`

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:177](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L177)

##### Returns

`number`

## Methods

### clearCache()

> **clearCache**(): `void`

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:286](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L286)

清空全部缓存

#### Returns

`void`

***

### getAccessor()

> **getAccessor**(`index`): [`GltfAccessor`](../../gltf-types/interfaces/GltfAccessor.md)

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:181](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L181)

#### Parameters

##### index

`number`

#### Returns

[`GltfAccessor`](../../gltf-types/interfaces/GltfAccessor.md)

***

### read()

> **read**(`index`): [`GltfRawArray`](../type-aliases/GltfRawArray.md)

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:188](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L188)

读取原始 componentType 对应的 TypedArray（不做 normalized 转换）

#### Parameters

##### index

`number`

#### Returns

[`GltfRawArray`](../type-aliases/GltfRawArray.md)

***

### readAsFloat32()

> **readAsFloat32**(`index`): `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:193](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L193)

读取并转换为 Float32Array；normalized 属性会按规范归一化

#### Parameters

##### index

`number`

#### Returns

`Float32Array`

***

### readAsUint32()

> **readAsUint32**(`index`): `Uint32Array`

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:219](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L219)

读取并转换为 Uint32Array，用于索引 / JOINTS_0 等整型数据

#### Parameters

##### index

`number`

#### Returns

`Uint32Array`

***

### readIndices()

> **readIndices**(`index`): `Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:263](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L263)

读取索引，自动选择 Uint16Array 或 Uint32Array

#### Parameters

##### index

`number`

#### Returns

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

***

### readMat4()

> **readMat4**(`index`): `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:254](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L254)

读取 MAT4 并转换为 Float32Array（列主序）

#### Parameters

##### index

`number`

#### Returns

`Float32Array`

***

### readVec3()

> **readVec3**(`index`): `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:236](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L236)

读取 VEC3 并转换为 Float32Array

#### Parameters

##### index

`number`

#### Returns

`Float32Array`

***

### readVec4()

> **readVec4**(`index`): `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-accessor.ts:245](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-accessor.ts#L245)

读取 VEC4 并转换为 Float32Array

#### Parameters

##### index

`number`

#### Returns

`Float32Array`
