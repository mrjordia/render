[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/abstract-indexed-geometry](../README.md) / AbstractIndexedGeometry

# Abstract Class: AbstractIndexedGeometry

Defined in: [src/geometry/abstract-indexed-geometry.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-indexed-geometry.ts#L16)

索引几何体抽象基类（顶点属性 + 索引缓冲）。

## Extends

- [`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md)

## Extended by

- [`AbstractMeshGeometry`](../../abstract-mesh-geometry/classes/AbstractMeshGeometry.md)
- [`PointsGeometry`](../../points-geometry/classes/PointsGeometry.md)
- [`ParticleGeometry`](../../../particle/particle-geometry/classes/ParticleGeometry.md)

## Constructors

### Constructor

> **new AbstractIndexedGeometry**(`config?`): `AbstractIndexedGeometry`

Defined in: [src/geometry/abstract-geometry.ts:67](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L67)

#### Parameters

##### config?

`Partial`\<[`AbstractGeometryConfig`](../../abstract-geometry/interfaces/AbstractGeometryConfig.md)\> = `{}`

#### Returns

`AbstractIndexedGeometry`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`constructor`](../../abstract-geometry/classes/AbstractGeometry.md#constructor)

## Properties

### aabb

> `readonly` **aabb**: [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/geometry/abstract-geometry.ts:65](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L65)

本地模型轴对齐包围盒（用于阴影范围计算）

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`aabb`](../../abstract-geometry/classes/AbstractGeometry.md#aabb)

***

### boundingSphere

> `readonly` **boundingSphere**: [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/geometry/abstract-geometry.ts:50](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L50)

本地模型包围球（用于视锥剔除）

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`boundingSphere`](../../abstract-geometry/classes/AbstractGeometry.md#boundingsphere)

***

### id

> `readonly` **id**: `string`

Defined in: [src/geometry/abstract-geometry.ts:47](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L47)

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`id`](../../abstract-geometry/classes/AbstractGeometry.md#id)

***

### instanceCount

> **instanceCount**: `number` = `1`

Defined in: [src/geometry/abstract-geometry.ts:48](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L48)

本次绘制的实例数；非实例化几何体为 1

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`instanceCount`](../../abstract-geometry/classes/AbstractGeometry.md#instancecount)

***

### POSITION\_LOCATION

> `readonly` `static` **POSITION\_LOCATION**: [`POSITION`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#position) = `VERTEX_ATTRIBUTE_LOCATION.POSITION`

Defined in: [src/geometry/abstract-geometry.ts:92](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L92)

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`POSITION_LOCATION`](../../abstract-geometry/classes/AbstractGeometry.md#position_location)

***

### POSITION\_LOCATION\_KEY

> `readonly` `static` **POSITION\_LOCATION\_KEY**: `"positionLocation"` = `'positionLocation'`

Defined in: [src/geometry/abstract-geometry.ts:93](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L93)

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`POSITION_LOCATION_KEY`](../../abstract-geometry/classes/AbstractGeometry.md#position_location_key)

## Accessors

### hasInstanceColor

#### Get Signature

> **get** **hasInstanceColor**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:229](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L229)

是否携带每实例颜色；几何体本身不承载实例状态，固定为 false

##### Returns

`boolean`

是否携带每实例颜色（决定 USE_INSTANCE_COLOR 编译开关与实例布局 stride）

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`hasInstanceColor`](../../abstract-geometry/classes/AbstractGeometry.md#hasinstancecolor)

***

### hasTangents

#### Get Signature

> **get** **hasTangents**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:219](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L219)

是否携带切线数据；非网格几何体固定为 false（网格几何体按实际数据覆盖）

##### Returns

`boolean`

是否携带切线数据（决定 USE_TANGENT 编译开关）

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`hasTangents`](../../abstract-geometry/classes/AbstractGeometry.md#hastangents)

***

### hasVertexColors

#### Get Signature

> **get** **hasVertexColors**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:224](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L224)

是否携带每顶点颜色；非网格几何体固定为 false（网格几何体按实际数据覆盖）

##### Returns

`boolean`

是否携带每顶点颜色（与 `USE_VERTEX_COLOR` 编译开关对应）。
语义：线性值，rgb 与材质 albedo 相乘；alpha 是否参与由材质开关决定。

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`hasVertexColors`](../../abstract-geometry/classes/AbstractGeometry.md#hasvertexcolors)

***

### indexBuffer

#### Get Signature

> **get** **indexBuffer**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../vertex-input-bundle/interfaces/IndexInfo.md)\>

Defined in: [src/geometry/abstract-indexed-geometry.ts:28](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-indexed-geometry.ts#L28)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../vertex-input-bundle/interfaces/IndexInfo.md)\>

***

### indexCount

#### Get Signature

> **get** **indexCount**(): `number`

Defined in: [src/geometry/abstract-indexed-geometry.ts:18](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-indexed-geometry.ts#L18)

##### Returns

`number`

***

### indexFormat

#### Get Signature

> **get** **indexFormat**(): `GPUIndexFormat`

Defined in: [src/geometry/abstract-indexed-geometry.ts:32](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-indexed-geometry.ts#L32)

##### Returns

`GPUIndexFormat`

***

### indices

#### Get Signature

> **get** **indices**(): `Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-indexed-geometry.ts:24](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-indexed-geometry.ts#L24)

##### Returns

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

***

### initialized

#### Get Signature

> **get** **initialized**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:254](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L254)

##### Returns

`boolean`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`initialized`](../../abstract-geometry/classes/AbstractGeometry.md#initialized)

***

### isInstanced

#### Get Signature

> **get** **isInstanced**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:238](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L238)

是否通过实例缓冲扩展出多个实例。
几何体本身始终代表可共享的模型资产，因此默认 false；
实例化由"几何体 + 实例缓冲"的组合对象声明，而不是几何体自身。

##### Returns

`boolean`

是否通过实例缓冲扩展（实例绑定为 true；几何体本身默认为 false）

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`isInstanced`](../../abstract-geometry/classes/AbstractGeometry.md#isinstanced)

***

### isSkinned

#### Get Signature

> **get** **isSkinned**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:214](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L214)

是否为蒙皮网格几何体（携带骨骼索引/权重）

##### Returns

`boolean`

是否蒙皮网格（携带骨骼索引/权重）

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`isSkinned`](../../abstract-geometry/classes/AbstractGeometry.md#isskinned)

***

### morphTargetCount

#### Get Signature

> **get** **morphTargetCount**(): `number`

Defined in: [src/geometry/abstract-geometry.ts:243](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L243)

是否包含 morph target；非网格几何体固定为 0

##### Returns

`number`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`morphTargetCount`](../../abstract-geometry/classes/AbstractGeometry.md#morphtargetcount)

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:250](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L250)

##### Returns

`string`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`name`](../../abstract-geometry/classes/AbstractGeometry.md#name)

***

### positions

#### Get Signature

> **get** **positions**(): `Float32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-geometry.ts:256](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L256)

##### Returns

`Float32Array`\<`ArrayBufferLike`\>

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`positions`](../../abstract-geometry/classes/AbstractGeometry.md#positions)

***

### subMeshes

#### Get Signature

> **get** **subMeshes**(): readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:106](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L106)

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

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`subMeshes`](../../abstract-geometry/classes/AbstractGeometry.md#submeshes)

***

### vertexBuffers

#### Get Signature

> **get** **vertexBuffers**(): [`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

Defined in: [src/geometry/abstract-geometry.ts:258](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L258)

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

##### Returns

[`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`vertexBuffers`](../../abstract-geometry/classes/AbstractGeometry.md#vertexbuffers)

***

### vertexCount

#### Get Signature

> **get** **vertexCount**(): `number`

Defined in: [src/geometry/abstract-geometry.ts:95](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L95)

顶点数

##### Returns

`number`

顶点数

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`vertexCount`](../../abstract-geometry/classes/AbstractGeometry.md#vertexcount)

## Methods

### applyMorphWeights()

> **applyMorphWeights**(`_weights`): `void`

Defined in: [src/geometry/abstract-geometry.ts:248](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L248)

应用 morph 权重；非网格几何体为空操作

#### Parameters

##### \_weights

`ArrayLike`\<`number`\>

#### Returns

`void`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`applyMorphWeights`](../../abstract-geometry/classes/AbstractGeometry.md#applymorphweights)

***

### clearSubMeshes()

> **clearSubMeshes**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:188](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L188)

清除子网格 / 材质分段，恢复整几何体单材质绘制语义。

#### Returns

`void`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`clearSubMeshes`](../../abstract-geometry/classes/AbstractGeometry.md#clearsubmeshes)

***

### clone()

> **clone**(): [`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md) \| `null`

Defined in: [src/geometry/abstract-geometry.ts:313](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L313)

创建可独立变形的几何体副本（morph 等实例级数据需要）。
默认不支持克隆，返回 null。

#### Returns

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md) \| `null`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`clone`](../../abstract-geometry/classes/AbstractGeometry.md#clone)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:317](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L317)

#### Returns

`void`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`destroy`](../../abstract-geometry/classes/AbstractGeometry.md#destroy)

***

### gatherGPUBuffers()

> **gatherGPUBuffers**(`out`): `number`

Defined in: [src/geometry/abstract-geometry.ts:279](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L279)

把顶点 GPUBuffer 写入复用数组，避免每个 draw 生成临时对象/数组

#### Parameters

##### out

(`GPUBuffer` \| `undefined`)[]

#### Returns

`number`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`gatherGPUBuffers`](../../abstract-geometry/classes/AbstractGeometry.md#gathergpubuffers)

***

### getPipelineSignature()

> **getPipelineSignature**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:266](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L266)

顶点输入布局签名，用于管线缓存键。
布局在 initWebGPUBuffers 之后不再变化，缓存可避免每帧每个 draw 重建字符串。

#### Returns

`string`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`getPipelineSignature`](../../abstract-geometry/classes/AbstractGeometry.md#getpipelinesignature)

***

### getVertexBufferLayouts()

> **getVertexBufferLayouts**(): `GPUVertexBufferLayout`[]

Defined in: [src/geometry/abstract-geometry.ts:305](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L305)

顶点缓冲布局（顺序与 gatherGPUBuffers() 一致）

#### Returns

`GPUVertexBufferLayout`[]

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`getVertexBufferLayouts`](../../abstract-geometry/classes/AbstractGeometry.md#getvertexbufferlayouts)

***

### initWebGPUBufferAsync()

> **initWebGPUBufferAsync**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:288](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L288)

#### Returns

`void`

#### Inherited from

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`initWebGPUBufferAsync`](../../abstract-geometry/classes/AbstractGeometry.md#initwebgpubufferasync)

***

### initWebGPUBuffers()

> **initWebGPUBuffers**(): `void`

Defined in: [src/geometry/abstract-indexed-geometry.ts:36](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-indexed-geometry.ts#L36)

#### Returns

`void`

#### Overrides

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`initWebGPUBuffers`](../../abstract-geometry/classes/AbstractGeometry.md#initwebgpubuffers)

***

### setSubMeshes()

> **setSubMeshes**(`subMeshes`): `void`

Defined in: [src/geometry/abstract-geometry.ts:122](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L122)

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

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md).[`setSubMeshes`](../../abstract-geometry/classes/AbstractGeometry.md#setsubmeshes)
