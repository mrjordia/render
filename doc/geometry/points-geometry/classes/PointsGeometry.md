[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/points-geometry](../README.md) / PointsGeometry

# Class: PointsGeometry

Defined in: [src/geometry/points-geometry.ts:31](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L31)

点渲染几何体：一个 billboard quad + 逐实例属性（位置/颜色/尺寸/UV rect）。

使用约束：
 - 实例容量在构造时由 `positions` 长度决定，缓冲大小固定，运行期不可扩容；
 - `updateInstancePositions/Colors/Sizes/Uvs` 是全量写入，数据长度必须与容量严格一致；
 - 需要减少参与绘制的数量时使用 `updateInstanceCount()`（不影响容量与布局）。

顶点槽位顺序（0 位置 / 1 UV / 2 实例位置 / 3 实例颜色 / 4 实例尺寸 / 5 实例 UV）
必须与 `initWebGPUBuffers()` 的 addEntry 顺序、points 着色器入参保持一致。

## Extends

- [`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md)

## Constructors

### Constructor

> **new PointsGeometry**(`config`): `PointsGeometry`

Defined in: [src/geometry/points-geometry.ts:66](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L66)

#### Parameters

##### config

`Partial`\<[`PointsGeometryConfig`](../interfaces/PointsGeometryConfig.md)\>

#### Returns

`PointsGeometry`

#### Overrides

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`constructor`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#constructor)

## Properties

### aabb

> `readonly` **aabb**: [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/geometry/abstract-geometry.ts:65](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L65)

本地模型轴对齐包围盒（用于阴影范围计算）

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`aabb`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#aabb)

***

### boundingSphere

> `readonly` **boundingSphere**: [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/geometry/abstract-geometry.ts:50](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L50)

本地模型包围球（用于视锥剔除）

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`boundingSphere`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#boundingsphere)

***

### id

> `readonly` **id**: `string`

Defined in: [src/geometry/abstract-geometry.ts:47](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L47)

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`id`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#id)

***

### instanceCount

> **instanceCount**: `number` = `1`

Defined in: [src/geometry/abstract-geometry.ts:48](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L48)

本次绘制的实例数；非实例化几何体为 1

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`instanceCount`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#instancecount)

***

### quadIndexCount

> `readonly` **quadIndexCount**: `6` = `6`

Defined in: [src/geometry/points-geometry.ts:49](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L49)

***

### INSTANCE\_COLOR\_LOCATION

> `readonly` `static` **INSTANCE\_COLOR\_LOCATION**: `3` = `3`

Defined in: [src/geometry/points-geometry.ts:38](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L38)

***

### INSTANCE\_COLOR\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_COLOR\_LOCATION\_KEY**: `"instanceColorLocation"` = `'instanceColorLocation'`

Defined in: [src/geometry/points-geometry.ts:39](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L39)

***

### INSTANCE\_POSITION\_LOCATION

> `readonly` `static` **INSTANCE\_POSITION\_LOCATION**: `2` = `2`

Defined in: [src/geometry/points-geometry.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L36)

***

### INSTANCE\_POSITION\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_POSITION\_LOCATION\_KEY**: `"instancePositionLocation"` = `'instancePositionLocation'`

Defined in: [src/geometry/points-geometry.ts:37](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L37)

***

### INSTANCE\_SIZE\_LOCATION

> `readonly` `static` **INSTANCE\_SIZE\_LOCATION**: `4` = `4`

Defined in: [src/geometry/points-geometry.ts:40](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L40)

***

### INSTANCE\_SIZE\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_SIZE\_LOCATION\_KEY**: `"instanceSizeLocation"` = `'instanceSizeLocation'`

Defined in: [src/geometry/points-geometry.ts:41](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L41)

***

### INSTANCE\_UV\_LOCATION

> `readonly` `static` **INSTANCE\_UV\_LOCATION**: `5` = `5`

Defined in: [src/geometry/points-geometry.ts:42](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L42)

***

### INSTANCE\_UV\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_UV\_LOCATION\_KEY**: `"instanceUvLocation"` = `'instanceUvLocation'`

Defined in: [src/geometry/points-geometry.ts:43](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L43)

***

### POSITION\_LOCATION

> `readonly` `static` **POSITION\_LOCATION**: [`POSITION`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#position) = `VERTEX_ATTRIBUTE_LOCATION.POSITION`

Defined in: [src/geometry/abstract-geometry.ts:92](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L92)

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`POSITION_LOCATION`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#position_location)

***

### POSITION\_LOCATION\_KEY

> `readonly` `static` **POSITION\_LOCATION\_KEY**: `"positionLocation"` = `'positionLocation'`

Defined in: [src/geometry/abstract-geometry.ts:93](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L93)

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`POSITION_LOCATION_KEY`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#position_location_key)

***

### UV\_LOCATION

> `readonly` `static` **UV\_LOCATION**: `1` = `1`

Defined in: [src/geometry/points-geometry.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L34)

***

### UV\_LOCATION\_KEY

> `readonly` `static` **UV\_LOCATION\_KEY**: `"uvLocation"` = `'uvLocation'`

Defined in: [src/geometry/points-geometry.ts:35](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L35)

## Accessors

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [src/geometry/points-geometry.ts:74](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L74)

实例容量（缓冲大小在构造时固定，运行期不可扩容）。
由构造传入的 positions 长度决定；需要更多实例请创建新的几何体。

##### Returns

`number`

***

### colorsColorSpace

#### Get Signature

> **get** **colorsColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/geometry/points-geometry.ts:78](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L78)

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

***

### hasInstanceColor

#### Get Signature

> **get** **hasInstanceColor**(): `boolean`

Defined in: [src/geometry/points-geometry.ts:86](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L86)

是否携带每实例颜色；几何体本身不承载实例状态，固定为 false

##### Returns

`boolean`

是否携带每实例颜色（决定 USE_INSTANCE_COLOR 编译开关与实例布局 stride）

#### Overrides

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`hasInstanceColor`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#hasinstancecolor)

***

### hasTangents

#### Get Signature

> **get** **hasTangents**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:219](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L219)

是否携带切线数据；非网格几何体固定为 false（网格几何体按实际数据覆盖）

##### Returns

`boolean`

是否携带切线数据（决定 USE_TANGENT 编译开关）

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`hasTangents`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#hastangents)

***

### hasVertexColors

#### Get Signature

> **get** **hasVertexColors**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:224](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L224)

是否携带每顶点颜色；非网格几何体固定为 false（网格几何体按实际数据覆盖）

##### Returns

`boolean`

是否携带每顶点颜色（与 `USE_VERTEX_COLOR` 编译开关对应）。
语义：线性值，rgb 与材质 albedo 相乘；alpha 是否参与由材质开关决定。

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`hasVertexColors`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#hasvertexcolors)

***

### indexBuffer

#### Get Signature

> **get** **indexBuffer**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../vertex-input-bundle/interfaces/IndexInfo.md)\>

Defined in: [src/geometry/abstract-indexed-geometry.ts:28](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-indexed-geometry.ts#L28)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../vertex-input-bundle/interfaces/IndexInfo.md)\>

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`indexBuffer`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#indexbuffer)

***

### indexCount

#### Get Signature

> **get** **indexCount**(): `number`

Defined in: [src/geometry/abstract-indexed-geometry.ts:18](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-indexed-geometry.ts#L18)

##### Returns

`number`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`indexCount`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#indexcount)

***

### indexFormat

#### Get Signature

> **get** **indexFormat**(): `GPUIndexFormat`

Defined in: [src/geometry/abstract-indexed-geometry.ts:32](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-indexed-geometry.ts#L32)

##### Returns

`GPUIndexFormat`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`indexFormat`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#indexformat)

***

### indices

#### Get Signature

> **get** **indices**(): `Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-indexed-geometry.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-indexed-geometry.ts#L24)

##### Returns

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`indices`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#indices)

***

### initialized

#### Get Signature

> **get** **initialized**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:254](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L254)

##### Returns

`boolean`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`initialized`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#initialized)

***

### instanceColorSpace

#### Get Signature

> **get** **instanceColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/geometry/points-geometry.ts:82](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L82)

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

***

### isInstanced

#### Get Signature

> **get** **isInstanced**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:238](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L238)

是否通过实例缓冲扩展出多个实例。
几何体本身始终代表可共享的模型资产，因此默认 false；
实例化由"几何体 + 实例缓冲"的组合对象声明，而不是几何体自身。

##### Returns

`boolean`

是否通过实例缓冲扩展（实例绑定为 true；几何体本身默认为 false）

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`isInstanced`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#isinstanced)

***

### isSkinned

#### Get Signature

> **get** **isSkinned**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:214](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L214)

是否为蒙皮网格几何体（携带骨骼索引/权重）

##### Returns

`boolean`

是否蒙皮网格（携带骨骼索引/权重）

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`isSkinned`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#isskinned)

***

### morphTargetCount

#### Get Signature

> **get** **morphTargetCount**(): `number`

Defined in: [src/geometry/abstract-geometry.ts:243](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L243)

是否包含 morph target；非网格几何体固定为 0

##### Returns

`number`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`morphTargetCount`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#morphtargetcount)

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:250](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L250)

##### Returns

`string`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`name`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#name)

***

### positions

#### Get Signature

> **get** **positions**(): `Float32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-geometry.ts:256](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L256)

##### Returns

`Float32Array`\<`ArrayBufferLike`\>

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`positions`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#positions)

***

### subMeshes

#### Get Signature

> **get** **subMeshes**(): readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:106](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L106)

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

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`subMeshes`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#submeshes)

***

### vertexBuffers

#### Get Signature

> **get** **vertexBuffers**(): [`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

Defined in: [src/geometry/abstract-geometry.ts:258](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L258)

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

##### Returns

[`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`vertexBuffers`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#vertexbuffers)

***

### vertexCount

#### Get Signature

> **get** **vertexCount**(): `number`

Defined in: [src/geometry/abstract-geometry.ts:95](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L95)

顶点数

##### Returns

`number`

顶点数

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`vertexCount`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#vertexcount)

## Methods

### applyMorphWeights()

> **applyMorphWeights**(`_weights`): `void`

Defined in: [src/geometry/abstract-geometry.ts:248](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L248)

应用 morph 权重；非网格几何体为空操作

#### Parameters

##### \_weights

`ArrayLike`\<`number`\>

#### Returns

`void`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`applyMorphWeights`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#applymorphweights)

***

### clearSubMeshes()

> **clearSubMeshes**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:188](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L188)

清除子网格 / 材质分段，恢复整几何体单材质绘制语义。

#### Returns

`void`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`clearSubMeshes`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#clearsubmeshes)

***

### clone()

> **clone**(): [`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md) \| `null`

Defined in: [src/geometry/abstract-geometry.ts:313](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L313)

创建可独立变形的几何体副本（morph 等实例级数据需要）。
默认不支持克隆，返回 null。

#### Returns

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md) \| `null`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`clone`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#clone)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/geometry/points-geometry.ts:304](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L304)

#### Returns

`void`

#### Overrides

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`destroy`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#destroy)

***

### gatherGPUBuffers()

> **gatherGPUBuffers**(`out`): `number`

Defined in: [src/geometry/abstract-geometry.ts:279](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L279)

把顶点 GPUBuffer 写入复用数组，避免每个 draw 生成临时对象/数组

#### Parameters

##### out

(`GPUBuffer` \| `undefined`)[]

#### Returns

`number`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`gatherGPUBuffers`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#gathergpubuffers)

***

### getInstancePositionAt()

> **getInstancePositionAt**(`index`, `out`): `boolean`

Defined in: [src/geometry/points-geometry.ts:283](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L283)

读取指定实例（点）的模型空间位置。

#### Parameters

##### index

`number`

实例下标

##### out

[`Vector3`](../../../math/vector3/classes/Vector3.md)

输出向量

#### Returns

`boolean`

下标有效时写入 `out` 并返回 `true`

#### Remarks

供射线拾取等 CPU 侧查询使用：`positions` 是 quad 顶点（固定 4 个），
真实点位在实例属性里，必须通过本方法读取。

***

### getInstanceSizeAt()

> **getInstanceSizeAt**(`index`): `number`

Defined in: [src/geometry/points-geometry.ts:298](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L298)

读取指定实例的尺寸倍数（对应着色器中的 `instanceSize`）。

#### Parameters

##### index

`number`

实例下标

#### Returns

`number`

尺寸倍数；下标无效时为 `1`

***

### getPipelineSignature()

> **getPipelineSignature**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:266](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L266)

顶点输入布局签名，用于管线缓存键。
布局在 initWebGPUBuffers 之后不再变化，缓存可避免每帧每个 draw 重建字符串。

#### Returns

`string`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`getPipelineSignature`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#getpipelinesignature)

***

### getVertexBufferLayouts()

> **getVertexBufferLayouts**(): `GPUVertexBufferLayout`[]

Defined in: [src/geometry/abstract-geometry.ts:305](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L305)

顶点缓冲布局（顺序与 gatherGPUBuffers() 一致）

#### Returns

`GPUVertexBufferLayout`[]

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`getVertexBufferLayouts`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#getvertexbufferlayouts)

***

### initWebGPUBufferAsync()

> **initWebGPUBufferAsync**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:288](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L288)

#### Returns

`void`

#### Inherited from

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`initWebGPUBufferAsync`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#initwebgpubufferasync)

***

### initWebGPUBuffers()

> **initWebGPUBuffers**(): `void`

Defined in: [src/geometry/points-geometry.ts:165](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L165)

#### Returns

`void`

#### Overrides

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`initWebGPUBuffers`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#initwebgpubuffers)

***

### setSubMeshes()

> **setSubMeshes**(`subMeshes`): `void`

Defined in: [src/geometry/abstract-geometry.ts:122](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L122)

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

[`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`setSubMeshes`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#setsubmeshes)

***

### updateInstanceColors()

> **updateInstanceColors**(`data`): `void`

Defined in: [src/geometry/points-geometry.ts:233](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L233)

#### Parameters

##### data

`Float32Array`

#### Returns

`void`

***

### updateInstanceCount()

> **updateInstanceCount**(`count`): `void`

Defined in: [src/geometry/points-geometry.ts:258](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L258)

设置参与绘制的实例数量（逻辑计数，不改变缓冲容量）。
容量由构造时的 positions 长度决定；数量变化会同步刷新包围体。

#### Parameters

##### count

`number`

#### Returns

`void`

***

### updateInstancePositions()

> **updateInstancePositions**(`data`): `void`

Defined in: [src/geometry/points-geometry.ts:226](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L226)

#### Parameters

##### data

`Float32Array`

#### Returns

`void`

***

### updateInstanceSizes()

> **updateInstanceSizes**(`data`): `void`

Defined in: [src/geometry/points-geometry.ts:240](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L240)

#### Parameters

##### data

`Float32Array`

#### Returns

`void`

***

### updateInstanceUvs()

> **updateInstanceUvs**(`data`): `void`

Defined in: [src/geometry/points-geometry.ts:247](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/points-geometry.ts#L247)

#### Parameters

##### data

`Float32Array`

#### Returns

`void`
