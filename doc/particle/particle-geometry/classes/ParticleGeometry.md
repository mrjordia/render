[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-geometry](../README.md) / ParticleGeometry

# Class: ParticleGeometry

Defined in: [src/particle/particle-geometry.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L25)

粒子几何体：一个共享的 billboard quad + 一个外部持有的动态实例槽。

与 PointsGeometry 的区别：
 - 实例缓冲由 `ParticleBuffer` 持有，容量可增长；扩容只替换 GPUBuffer，布局不变；
 - 渲染路径完全使用模块级静态常量，不依赖 `generateData()` 写入的实例字段，
   避免 class-field 语义差异（Babel 丢弃声明字段 / tsc define 语义重置）导致的问题。

## Extends

- [`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md)

## Constructors

### Constructor

> **new ParticleGeometry**(`buffer`, `config?`): `ParticleGeometry`

Defined in: [src/particle/particle-geometry.ts:35](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L35)

#### Parameters

##### buffer

[`ParticleInstanceSource`](../../particle-buffer/interfaces/ParticleInstanceSource.md)

借用的实例数据源（生命周期由发射器 / 组件管理）

##### config?

`Partial`\<[`AbstractIndexedGeometryConfig`](../../../geometry/abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md)\> = `{}`

几何体配置（可覆盖 `deferWebGPUInit` 等）

#### Returns

`ParticleGeometry`

#### Overrides

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`constructor`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#constructor)

## Properties

### aabb

> `readonly` **aabb**: [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/geometry/abstract-geometry.ts:65](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L65)

本地模型轴对齐包围盒（用于阴影范围计算）

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`aabb`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#aabb)

***

### boundingSphere

> `readonly` **boundingSphere**: [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/geometry/abstract-geometry.ts:50](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L50)

本地模型包围球（用于视锥剔除）

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`boundingSphere`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#boundingsphere)

***

### id

> `readonly` **id**: `string`

Defined in: [src/geometry/abstract-geometry.ts:47](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L47)

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`id`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#id)

***

### instanceCount

> **instanceCount**: `number` = `1`

Defined in: [src/geometry/abstract-geometry.ts:48](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L48)

本次绘制的实例数；非实例化几何体为 1

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`instanceCount`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#instancecount)

***

### LOCATION

> `readonly` `static` **LOCATION**: `object` = `PARTICLE_ATTRIBUTE_LOCATION`

Defined in: [src/particle/particle-geometry.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L27)

实例属性 location 集合（`PARTICLE_ATTRIBUTE_LOCATION`）。

#### INSTANCE\_COLOR

> `readonly` **INSTANCE\_COLOR**: `3` = `3`

#### INSTANCE\_MISC

> `readonly` **INSTANCE\_MISC**: `6` = `6`

#### INSTANCE\_POSITION

> `readonly` **INSTANCE\_POSITION**: `2` = `2`

#### INSTANCE\_SIZE

> `readonly` **INSTANCE\_SIZE**: `4` = `4`

#### INSTANCE\_UV

> `readonly` **INSTANCE\_UV**: `5` = `5`

#### QUAD\_POSITION

> `readonly` **QUAD\_POSITION**: `0` = `0`

#### QUAD\_UV

> `readonly` **QUAD\_UV**: `1` = `1`

***

### POSITION\_LOCATION

> `readonly` `static` **POSITION\_LOCATION**: [`POSITION`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#position) = `VERTEX_ATTRIBUTE_LOCATION.POSITION`

Defined in: [src/geometry/abstract-geometry.ts:92](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L92)

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`POSITION_LOCATION`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#position_location)

***

### POSITION\_LOCATION\_KEY

> `readonly` `static` **POSITION\_LOCATION\_KEY**: `"positionLocation"` = `'positionLocation'`

Defined in: [src/geometry/abstract-geometry.ts:93](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L93)

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`POSITION_LOCATION_KEY`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#position_location_key)

## Accessors

### buffer

#### Get Signature

> **get** **buffer**(): [`ParticleInstanceSource`](../../particle-buffer/interfaces/ParticleInstanceSource.md)

Defined in: [src/particle/particle-geometry.ts:44](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L44)

本几何体借用的实例数据源（生命周期由发射器/组件管理）

##### Returns

[`ParticleInstanceSource`](../../particle-buffer/interfaces/ParticleInstanceSource.md)

***

### hasInstanceColor

#### Get Signature

> **get** **hasInstanceColor**(): `boolean`

Defined in: [src/particle/particle-geometry.ts:54](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L54)

恒为 `true`（粒子实例带颜色）。

##### Returns

`boolean`

是否携带每实例颜色（决定 USE_INSTANCE_COLOR 编译开关与实例布局 stride）

#### Overrides

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`hasInstanceColor`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#hasinstancecolor)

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

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`hasTangents`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#hastangents)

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

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`hasVertexColors`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#hasvertexcolors)

***

### indexBuffer

#### Get Signature

> **get** **indexBuffer**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../../geometry/vertex-input-bundle/interfaces/IndexInfo.md)\>

Defined in: [src/geometry/abstract-indexed-geometry.ts:28](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-indexed-geometry.ts#L28)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../../geometry/vertex-input-bundle/interfaces/IndexInfo.md)\>

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`indexBuffer`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#indexbuffer)

***

### indexCount

#### Get Signature

> **get** **indexCount**(): `number`

Defined in: [src/geometry/abstract-indexed-geometry.ts:18](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-indexed-geometry.ts#L18)

##### Returns

`number`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`indexCount`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#indexcount)

***

### indexFormat

#### Get Signature

> **get** **indexFormat**(): `GPUIndexFormat`

Defined in: [src/geometry/abstract-indexed-geometry.ts:32](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-indexed-geometry.ts#L32)

##### Returns

`GPUIndexFormat`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`indexFormat`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#indexformat)

***

### indices

#### Get Signature

> **get** **indices**(): `Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-indexed-geometry.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-indexed-geometry.ts#L24)

##### Returns

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`indices`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#indices)

***

### initialized

#### Get Signature

> **get** **initialized**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:254](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L254)

##### Returns

`boolean`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`initialized`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#initialized)

***

### instanceColorSpace

#### Get Signature

> **get** **instanceColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/particle/particle-geometry.ts:49](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L49)

粒子实例颜色默认按 sRGB 作者空间。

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

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`isInstanced`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#isinstanced)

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

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`isSkinned`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#isskinned)

***

### morphTargetCount

#### Get Signature

> **get** **morphTargetCount**(): `number`

Defined in: [src/geometry/abstract-geometry.ts:243](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L243)

是否包含 morph target；非网格几何体固定为 0

##### Returns

`number`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`morphTargetCount`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#morphtargetcount)

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:250](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L250)

##### Returns

`string`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`name`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#name)

***

### positions

#### Get Signature

> **get** **positions**(): `Float32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-geometry.ts:256](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L256)

##### Returns

`Float32Array`\<`ArrayBufferLike`\>

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`positions`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#positions)

***

### quadIndexCount

#### Get Signature

> **get** **quadIndexCount**(): `number`

Defined in: [src/particle/particle-geometry.ts:59](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L59)

billboard quad 的索引数量（6）。

##### Returns

`number`

***

### subMeshes

#### Get Signature

> **get** **subMeshes**(): readonly [`GeometrySubMesh`](../../../geometry/geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:106](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L106)

当前子网格 / 材质分段（只读视图）。

##### Remarks

空数组表示未声明分段（按整几何体单材质绘制）。
返回内部只读数组以避免渲染热路径分配；修改请使用 [setSubMeshes](../../../geometry/abstract-geometry/classes/AbstractGeometry.md#setsubmeshes) / [clearSubMeshes](../../../geometry/abstract-geometry/classes/AbstractGeometry.md#clearsubmeshes)。

##### Returns

readonly [`GeometrySubMesh`](../../../geometry/geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

可选的子网格 / 材质分段描述。

#### Remarks

未提供或为空数组时：保持单材质、整几何体一次绘制；
非空时：每个子网格提供索引绘制区间与 `materialIndex`（映射组件材质数组）。
仅索引几何体有效；范围校验与字段语义见 [GeometrySubMesh](../../../geometry/geometry-sub-mesh/interfaces/GeometrySubMesh.md)。

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`subMeshes`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#submeshes)

***

### vertexBuffers

#### Get Signature

> **get** **vertexBuffers**(): [`VertexBuffer`](../../../geometry/vertex-input-bundle/interfaces/VertexBuffer.md)[]

Defined in: [src/geometry/abstract-geometry.ts:258](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L258)

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

##### Returns

[`VertexBuffer`](../../../geometry/vertex-input-bundle/interfaces/VertexBuffer.md)[]

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`vertexBuffers`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#vertexbuffers)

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

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`vertexCount`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#vertexcount)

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

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`applyMorphWeights`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#applymorphweights)

***

### clearSubMeshes()

> **clearSubMeshes**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:188](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L188)

清除子网格 / 材质分段，恢复整几何体单材质绘制语义。

#### Returns

`void`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`clearSubMeshes`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#clearsubmeshes)

***

### clone()

> **clone**(): [`AbstractGeometry`](../../../geometry/abstract-geometry/classes/AbstractGeometry.md) \| `null`

Defined in: [src/geometry/abstract-geometry.ts:313](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L313)

创建可独立变形的几何体副本（morph 等实例级数据需要）。
默认不支持克隆，返回 null。

#### Returns

[`AbstractGeometry`](../../../geometry/abstract-geometry/classes/AbstractGeometry.md) \| `null`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`clone`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#clone)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/particle/particle-geometry.ts:118](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L118)

释放几何体缓冲并把实例数量归零。

#### Returns

`void`

#### Overrides

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`destroy`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#destroy)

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

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`gatherGPUBuffers`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#gathergpubuffers)

***

### getPipelineSignature()

> **getPipelineSignature**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:266](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L266)

顶点输入布局签名，用于管线缓存键。
布局在 initWebGPUBuffers 之后不再变化，缓存可避免每帧每个 draw 重建字符串。

#### Returns

`string`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`getPipelineSignature`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#getpipelinesignature)

***

### getVertexBufferLayouts()

> **getVertexBufferLayouts**(): `GPUVertexBufferLayout`[]

Defined in: [src/geometry/abstract-geometry.ts:305](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L305)

顶点缓冲布局（顺序与 gatherGPUBuffers() 一致）

#### Returns

`GPUVertexBufferLayout`[]

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`getVertexBufferLayouts`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#getvertexbufferlayouts)

***

### initWebGPUBufferAsync()

> **initWebGPUBufferAsync**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:288](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L288)

#### Returns

`void`

#### Inherited from

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`initWebGPUBufferAsync`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#initwebgpubufferasync)

***

### initWebGPUBuffers()

> **initWebGPUBuffers**(): `void`

Defined in: [src/particle/particle-geometry.ts:78](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L78)

初始化 GPU 顶点 / 索引缓冲与动态实例槽（幂等）。

#### Returns

`void`

#### Overrides

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`initWebGPUBuffers`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#initwebgpubuffers)

***

### setSubMeshes()

> **setSubMeshes**(`subMeshes`): `void`

Defined in: [src/geometry/abstract-geometry.ts:122](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/abstract-geometry.ts#L122)

设置子网格 / 材质分段；传入 `null` / `undefined` / 空数组等价于 [clearSubMeshes](../../../geometry/abstract-geometry/classes/AbstractGeometry.md#clearsubmeshes)。

#### Parameters

##### subMeshes

readonly [`GeometrySubMesh`](../../../geometry/geometry-sub-mesh/interfaces/GeometrySubMesh.md)[] \| `null` \| `undefined`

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

[`AbstractIndexedGeometry`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md).[`setSubMeshes`](../../../geometry/abstract-indexed-geometry/classes/AbstractIndexedGeometry.md#setsubmeshes)

***

### syncInstanceCount()

> **syncInstanceCount**(): `void`

Defined in: [src/particle/particle-geometry.ts:113](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-geometry.ts#L113)

把逻辑数量同步到 RenderableGeometry.instanceCount（渲染前调用）

#### Returns

`void`
