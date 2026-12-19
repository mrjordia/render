[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/skinned-mesh-geometry](../README.md) / SkinnedMeshGeometry

# Abstract Class: SkinnedMeshGeometry

Defined in: [src/geometry/skinned-mesh-geometry.ts:14](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L14)

蒙皮网格几何体抽象类。
在普通网格几何体的基础上增加骨骼索引(boneIndices)与骨骼权重(boneWeights)顶点数据。

每个顶点固定包含 4 个骨骼索引与 4 个骨骼权重:
 - boneIndices: Uint8Array(uint8x4) 或 Uint16Array(uint16x4)
 - boneWeights: Float32Array(float32x4)

子类需要在 generateBoneData() 中根据顶点数生成上述数据。

## Extends

- [`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md)

## Extended by

- [`GltfSkinnedMeshGeometry`](../../../asset/formats/gltf/gltf-geometry/classes/GltfSkinnedMeshGeometry.md)

## Constructors

### Constructor

> **new SkinnedMeshGeometry**(`config?`): `SkinnedMeshGeometry`

Defined in: [src/geometry/abstract-mesh-geometry.ts:77](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L77)

#### Parameters

##### config?

`Partial`\<[`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md)\> = `{}`

#### Returns

`SkinnedMeshGeometry`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`constructor`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#constructor)

## Properties

### aabb

> `readonly` **aabb**: [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/geometry/abstract-geometry.ts:65](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L65)

本地模型轴对齐包围盒（用于阴影范围计算）

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`aabb`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#aabb)

***

### boundingSphere

> `readonly` **boundingSphere**: [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/geometry/abstract-geometry.ts:50](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L50)

本地模型包围球（用于视锥剔除）

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`boundingSphere`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#boundingsphere)

***

### id

> `readonly` **id**: `string`

Defined in: [src/geometry/abstract-geometry.ts:47](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L47)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`id`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#id)

***

### instanceCount

> **instanceCount**: `number` = `1`

Defined in: [src/geometry/abstract-geometry.ts:48](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L48)

本次绘制的实例数；非实例化几何体为 1

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`instanceCount`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#instancecount)

***

### COLOR\_LOCATION

> `readonly` `static` **COLOR\_LOCATION**: [`VERTEX_COLOR`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#vertex_color) = `VERTEX_ATTRIBUTE_LOCATION.VERTEX_COLOR`

Defined in: [src/geometry/abstract-mesh-geometry.ts:44](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L44)

每顶点颜色顶点输入标准 location（固定排在切线之后）

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`COLOR_LOCATION`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#color_location)

***

### COLOR\_LOCATION\_KEY

> `readonly` `static` **COLOR\_LOCATION\_KEY**: `"vertexColorLocation"` = `'vertexColorLocation'`

Defined in: [src/geometry/abstract-mesh-geometry.ts:45](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L45)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`COLOR_LOCATION_KEY`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#color_location_key)

***

### JOINTS\_LOCATION

> `readonly` `static` **JOINTS\_LOCATION**: [`JOINTS`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#joints) = `VERTEX_ATTRIBUTE_LOCATION.JOINTS`

Defined in: [src/geometry/skinned-mesh-geometry.ts:16](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L16)

骨骼索引顶点输入标准 location

***

### JOINTS\_LOCATION\_KEY

> `readonly` `static` **JOINTS\_LOCATION\_KEY**: `"jointsLocation"` = `'jointsLocation'`

Defined in: [src/geometry/skinned-mesh-geometry.ts:17](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L17)

***

### NORMAL\_LOCATION

> `readonly` `static` **NORMAL\_LOCATION**: [`NORMAL`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#normal) = `VERTEX_ATTRIBUTE_LOCATION.NORMAL`

Defined in: [src/geometry/abstract-mesh-geometry.ts:39](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L39)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`NORMAL_LOCATION`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#normal_location)

***

### NORMAL\_LOCATION\_KEY

> `readonly` `static` **NORMAL\_LOCATION\_KEY**: `"normalLocation"` = `'normalLocation'`

Defined in: [src/geometry/abstract-mesh-geometry.ts:40](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L40)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`NORMAL_LOCATION_KEY`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#normal_location_key)

***

### POSITION\_LOCATION

> `readonly` `static` **POSITION\_LOCATION**: [`POSITION`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#position) = `VERTEX_ATTRIBUTE_LOCATION.POSITION`

Defined in: [src/geometry/abstract-geometry.ts:92](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L92)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`POSITION_LOCATION`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#position_location)

***

### POSITION\_LOCATION\_KEY

> `readonly` `static` **POSITION\_LOCATION\_KEY**: `"positionLocation"` = `'positionLocation'`

Defined in: [src/geometry/abstract-geometry.ts:93](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L93)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`POSITION_LOCATION_KEY`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#position_location_key)

***

### TANGENT\_LOCATION

> `readonly` `static` **TANGENT\_LOCATION**: [`TANGENT`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#tangent) = `VERTEX_ATTRIBUTE_LOCATION.TANGENT`

Defined in: [src/geometry/abstract-mesh-geometry.ts:41](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L41)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`TANGENT_LOCATION`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#tangent_location)

***

### TANGENT\_LOCATION\_KEY

> `readonly` `static` **TANGENT\_LOCATION\_KEY**: `"tangentLocation"` = `'tangentLocation'`

Defined in: [src/geometry/abstract-mesh-geometry.ts:42](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L42)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`TANGENT_LOCATION_KEY`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#tangent_location_key)

***

### UV\_LOCATION

> `readonly` `static` **UV\_LOCATION**: [`UV`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#uv) = `VERTEX_ATTRIBUTE_LOCATION.UV`

Defined in: [src/geometry/abstract-mesh-geometry.ts:37](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L37)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`UV_LOCATION`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#uv_location)

***

### UV\_LOCATION\_KEY

> `readonly` `static` **UV\_LOCATION\_KEY**: `"uvLocation"` = `'uvLocation'`

Defined in: [src/geometry/abstract-mesh-geometry.ts:38](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L38)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`UV_LOCATION_KEY`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#uv_location_key)

***

### UV2\_LOCATION

> `readonly` `static` **UV2\_LOCATION**: [`UV2`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#uv2) = `VERTEX_ATTRIBUTE_LOCATION.UV2`

Defined in: [src/geometry/abstract-mesh-geometry.ts:46](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L46)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`UV2_LOCATION`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#uv2_location)

***

### UV2\_LOCATION\_KEY

> `readonly` `static` **UV2\_LOCATION\_KEY**: `"uv2Location"` = `'uv2Location'`

Defined in: [src/geometry/abstract-mesh-geometry.ts:47](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L47)

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`UV2_LOCATION_KEY`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#uv2_location_key)

***

### WEIGHTS\_LOCATION

> `readonly` `static` **WEIGHTS\_LOCATION**: [`WEIGHTS`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#weights) = `VERTEX_ATTRIBUTE_LOCATION.WEIGHTS`

Defined in: [src/geometry/skinned-mesh-geometry.ts:19](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L19)

骨骼权重顶点输入标准 location

***

### WEIGHTS\_LOCATION\_KEY

> `readonly` `static` **WEIGHTS\_LOCATION\_KEY**: `"weightsLocation"` = `'weightsLocation'`

Defined in: [src/geometry/skinned-mesh-geometry.ts:20](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L20)

## Accessors

### boneIndexFormat

#### Get Signature

> **get** **boneIndexFormat**(): [`UINT8X4`](../../../constant/enumerations/VERTEX_FORMAT.md#uint8x4) \| [`UINT16X4`](../../../constant/enumerations/VERTEX_FORMAT.md#uint16x4)

Defined in: [src/geometry/skinned-mesh-geometry.ts:49](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L49)

骨骼索引顶点格式, 由数据类型决定

##### Returns

[`UINT8X4`](../../../constant/enumerations/VERTEX_FORMAT.md#uint8x4) \| [`UINT16X4`](../../../constant/enumerations/VERTEX_FORMAT.md#uint16x4)

***

### boneIndices

#### Get Signature

> **get** **boneIndices**(): `Uint8Array`\<`ArrayBufferLike`\> \| `Uint16Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/skinned-mesh-geometry.ts:36](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L36)

##### Returns

`Uint8Array`\<`ArrayBufferLike`\> \| `Uint16Array`\<`ArrayBufferLike`\>

***

### boneWeights

#### Get Signature

> **get** **boneWeights**(): `Float32Array`

Defined in: [src/geometry/skinned-mesh-geometry.ts:40](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L40)

##### Returns

`Float32Array`

***

### colors

#### Get Signature

> **get** **colors**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`Float32Array`\<`ArrayBufferLike`\>\>

Defined in: [src/geometry/abstract-mesh-geometry.ts:150](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L150)

每顶点颜色（RGBA，长度 = 顶点数 × 4，线性空间）；无数据时为 null

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`Float32Array`\<`ArrayBufferLike`\>\>

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`colors`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#colors)

***

### generateTangents

#### Get Signature

> **get** **generateTangents**(): `boolean`

Defined in: [src/geometry/abstract-mesh-geometry.ts:128](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L128)

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`generateTangents`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#generatetangents)

***

### hasInstanceColor

#### Get Signature

> **get** **hasInstanceColor**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:229](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L229)

是否携带每实例颜色；几何体本身不承载实例状态，固定为 false

##### Returns

`boolean`

是否携带每实例颜色（决定 USE_INSTANCE_COLOR 编译开关与实例布局 stride）

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`hasInstanceColor`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#hasinstancecolor)

***

### hasTangents

#### Get Signature

> **get** **hasTangents**(): `boolean`

Defined in: [src/geometry/abstract-mesh-geometry.ts:145](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L145)

是否携带可用的切线数据（外部提供或自动生成）

##### Returns

`boolean`

是否携带切线数据（决定 USE_TANGENT 编译开关）

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`hasTangents`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#hastangents)

***

### hasUv2

#### Get Signature

> **get** **hasUv2**(): `boolean`

Defined in: [src/geometry/abstract-mesh-geometry.ts:260](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L260)

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`hasUv2`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#hasuv2)

***

### hasVertexColors

#### Get Signature

> **get** **hasVertexColors**(): `boolean`

Defined in: [src/geometry/abstract-mesh-geometry.ts:155](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L155)

是否携带可用的顶点色数据（决定 `USE_VERTEX_COLOR` 编译开关）

##### Returns

`boolean`

是否携带每顶点颜色（与 `USE_VERTEX_COLOR` 编译开关对应）。
语义：线性值，rgb 与材质 albedo 相乘；alpha 是否参与由材质开关决定。

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`hasVertexColors`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#hasvertexcolors)

***

### indexBuffer

#### Get Signature

> **get** **indexBuffer**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../vertex-input-bundle/interfaces/IndexInfo.md)\>

Defined in: [src/geometry/abstract-indexed-geometry.ts:28](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-indexed-geometry.ts#L28)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../vertex-input-bundle/interfaces/IndexInfo.md)\>

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`indexBuffer`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#indexbuffer)

***

### indexCount

#### Get Signature

> **get** **indexCount**(): `number`

Defined in: [src/geometry/abstract-indexed-geometry.ts:18](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-indexed-geometry.ts#L18)

##### Returns

`number`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`indexCount`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#indexcount)

***

### indexFormat

#### Get Signature

> **get** **indexFormat**(): `GPUIndexFormat`

Defined in: [src/geometry/abstract-indexed-geometry.ts:32](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-indexed-geometry.ts#L32)

##### Returns

`GPUIndexFormat`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`indexFormat`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#indexformat)

***

### indices

#### Get Signature

> **get** **indices**(): `Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-indexed-geometry.ts:24](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-indexed-geometry.ts#L24)

##### Returns

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`indices`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#indices)

***

### initialized

#### Get Signature

> **get** **initialized**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:254](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L254)

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`initialized`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#initialized)

***

### isInstanced

#### Get Signature

> **get** **isInstanced**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:238](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L238)

是否通过实例缓冲扩展出多个实例。
几何体本身始终代表可共享的模型资产，因此默认 false；
实例化由"几何体 + 实例缓冲"的组合对象声明，而不是几何体自身。

##### Returns

`boolean`

是否通过实例缓冲扩展（实例绑定为 true；几何体本身默认为 false）

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`isInstanced`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#isinstanced)

***

### isSkinned

#### Get Signature

> **get** **isSkinned**(): `boolean`

Defined in: [src/geometry/skinned-mesh-geometry.ts:44](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L44)

是否为蒙皮网格几何体（携带骨骼索引/权重）

##### Returns

`boolean`

是否蒙皮网格（携带骨骼索引/权重）

#### Overrides

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`isSkinned`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#isskinned)

***

### morphTargetCount

#### Get Signature

> **get** **morphTargetCount**(): `number`

Defined in: [src/geometry/abstract-mesh-geometry.ts:159](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L159)

是否包含 morph target；非网格几何体固定为 0

##### Returns

`number`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`morphTargetCount`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#morphtargetcount)

***

### morphTargets

#### Get Signature

> **get** **morphTargets**(): readonly [`MorphTargetData`](../../abstract-mesh-geometry/interfaces/MorphTargetData.md)[]

Defined in: [src/geometry/abstract-mesh-geometry.ts:163](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L163)

##### Returns

readonly [`MorphTargetData`](../../abstract-mesh-geometry/interfaces/MorphTargetData.md)[]

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`morphTargets`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#morphtargets)

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:250](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L250)

##### Returns

`string`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`name`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#name)

***

### normals

#### Get Signature

> **get** **normals**(): `Float32Array`

Defined in: [src/geometry/abstract-mesh-geometry.ts:132](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L132)

##### Returns

`Float32Array`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`normals`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#normals)

***

### positions

#### Get Signature

> **get** **positions**(): `Float32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-geometry.ts:256](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L256)

##### Returns

`Float32Array`\<`ArrayBufferLike`\>

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`positions`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#positions)

***

### subMeshes

#### Get Signature

> **get** **subMeshes**(): readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:106](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L106)

当前子网格 / 材质分段（只读视图）。

##### Remarks

空数组表示未声明分段（按整几何体单材质绘制）。
返回内部只读数组以避免渲染热路径分配；修改请使用 [setSubMeshes](../../abstract-geometry/classes/AbstractGeometry.md#setsubmeshes) / [clearSubMeshes](../../abstract-geometry/classes/AbstractGeometry.md#clearsubmeshes)。

##### Returns

readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

可选的子网格 / 材质分段描述。

#### Remarks

未提供或为空数组时：保持单材质、整几何体一次绘制；
非空时：每个子网格提供索引绘制区间与 `materialIndex`（映射组件材质数组）。
仅索引几何体有效；范围校验与字段语义见 [GeometrySubMesh](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)。

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`subMeshes`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#submeshes)

***

### tangents

#### Get Signature

> **get** **tangents**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`Float32Array`\<`ArrayBufferLike`\>\>

Defined in: [src/geometry/abstract-mesh-geometry.ts:140](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L140)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`Float32Array`\<`ArrayBufferLike`\>\>

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`tangents`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#tangents)

***

### uvs

#### Get Signature

> **get** **uvs**(): `Float32Array`

Defined in: [src/geometry/abstract-mesh-geometry.ts:136](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L136)

##### Returns

`Float32Array`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`uvs`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#uvs)

***

### vertexBuffers

#### Get Signature

> **get** **vertexBuffers**(): [`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

Defined in: [src/geometry/abstract-geometry.ts:258](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L258)

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

##### Returns

[`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`vertexBuffers`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#vertexbuffers)

***

### vertexCount

#### Get Signature

> **get** **vertexCount**(): `number`

Defined in: [src/geometry/abstract-geometry.ts:95](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L95)

顶点数

##### Returns

`number`

顶点数

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`vertexCount`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#vertexcount)

## Methods

### applyMorphWeights()

> **applyMorphWeights**(`weights`): `void`

Defined in: [src/geometry/abstract-mesh-geometry.ts:184](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L184)

应用 morph 权重：positions/normals/tangents 写回 CPU 数组，
已初始化 GPU 缓冲时同步更新对应 vertex buffer。

#### Parameters

##### weights

`ArrayLike`\<`number`\>

#### Returns

`void`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`applyMorphWeights`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#applymorphweights)

***

### clearSubMeshes()

> **clearSubMeshes**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:188](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L188)

清除子网格 / 材质分段，恢复整几何体单材质绘制语义。

#### Returns

`void`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`clearSubMeshes`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#clearsubmeshes)

***

### clone()

> **clone**(): [`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md) \| `null`

Defined in: [src/geometry/abstract-geometry.ts:313](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L313)

创建可独立变形的几何体副本（morph 等实例级数据需要）。
默认不支持克隆，返回 null。

#### Returns

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md) \| `null`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`clone`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#clone)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/geometry/skinned-mesh-geometry.ts:85](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L85)

#### Returns

`void`

#### Overrides

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`destroy`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#destroy)

***

### gatherGPUBuffers()

> **gatherGPUBuffers**(`out`): `number`

Defined in: [src/geometry/abstract-geometry.ts:279](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L279)

把顶点 GPUBuffer 写入复用数组，避免每个 draw 生成临时对象/数组

#### Parameters

##### out

(`GPUBuffer` \| `undefined`)[]

#### Returns

`number`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`gatherGPUBuffers`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#gathergpubuffers)

***

### getPipelineSignature()

> **getPipelineSignature**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:266](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L266)

顶点输入布局签名，用于管线缓存键。
布局在 initWebGPUBuffers 之后不再变化，缓存可避免每帧每个 draw 重建字符串。

#### Returns

`string`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`getPipelineSignature`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#getpipelinesignature)

***

### getVertexBufferLayouts()

> **getVertexBufferLayouts**(): `GPUVertexBufferLayout`[]

Defined in: [src/geometry/abstract-geometry.ts:305](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L305)

顶点缓冲布局（顺序与 gatherGPUBuffers() 一致）

#### Returns

`GPUVertexBufferLayout`[]

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`getVertexBufferLayouts`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#getvertexbufferlayouts)

***

### initWebGPUBufferAsync()

> **initWebGPUBufferAsync**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:288](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L288)

#### Returns

`void`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`initWebGPUBufferAsync`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#initwebgpubufferasync)

***

### initWebGPUBuffers()

> **initWebGPUBuffers**(): `void`

Defined in: [src/geometry/skinned-mesh-geometry.ts:53](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/skinned-mesh-geometry.ts#L53)

#### Returns

`void`

#### Overrides

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`initWebGPUBuffers`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#initwebgpubuffers)

***

### setMorphTargets()

> **setMorphTargets**(`targets`): `void`

Defined in: [src/geometry/abstract-mesh-geometry.ts:171](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L171)

设置 morph target 数据。必须在 base positions/normals 就绪后调用。
当前使用 CPU morph（写回现有顶点缓冲）；GPU morph 留待后续优化。

#### Parameters

##### targets

[`MorphTargetData`](../../abstract-mesh-geometry/interfaces/MorphTargetData.md)[]

#### Returns

`void`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`setMorphTargets`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#setmorphtargets)

***

### setSubMeshes()

> **setSubMeshes**(`subMeshes`): `void`

Defined in: [src/geometry/abstract-geometry.ts:122](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-geometry.ts#L122)

设置子网格 / 材质分段；传入 `null` / `undefined` / 空数组等价于 [clearSubMeshes](../../abstract-geometry/classes/AbstractGeometry.md#clearsubmeshes)。

#### Parameters

##### subMeshes

readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[] \| `null` \| `undefined`

#### Returns

`void`

#### Remarks

校验并复制每条子网格（外部对象后续修改不影响几何体）：
- 非索引几何体：告警并忽略（清空已有分段）；
- `materialIndex` 必须为非负整数；
- `firstIndex` 必须为非负整数，`indexCount` 必须为正整数，区间不得超出索引数量；
- `baseVertex` 必须为整数（默认 0）；
- 非法输入抛出带 `[AbstractGeometry]` 前缀的错误。
变更 `subMeshes` 不影响顶点布局与管线签名。

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`setSubMeshes`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#setsubmeshes)

***

### updateColors()

> **updateColors**(`data`): `void`

Defined in: [src/geometry/abstract-mesh-geometry.ts:360](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L360)

更新每顶点颜色（长度必须等于当前顶点数 × 4）。
只写顶点缓冲，不改变布局与管线签名；未启用顶点色时抛错。

#### Parameters

##### data

`Float32Array`

#### Returns

`void`

#### Inherited from

[`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md).[`updateColors`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md#updatecolors)
