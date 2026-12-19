[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/abstract-geometry](../README.md) / AbstractGeometry

# Abstract Class: AbstractGeometry

Defined in: [src/geometry/abstract-geometry.ts:46](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L46)

抽象几何体：只描述顶点/索引数据与几何特征，不承载任何"每次绘制"的运行时状态。
实现 [RenderableGeometry](../../renderable-geometry/interfaces/RenderableGeometry.md)，可直接作为一次 draw 的顶点输入源；
实例化场景由"几何体 + 实例缓冲"的组合对象同样满足该契约，几何体因此保持可共享。

**SubMesh 材质分段契约**

作为多材质支持的基础，几何体可声明 `subMeshes`（[GeometrySubMesh](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)）：
- 仅索引几何体支持；未设置或空数组时保持既有“整几何体一次绘制”语义；
- 每个子网格提供 `firstIndex / indexCount / baseVertex` 索引绘制范围与 `materialIndex` 材质槽映射；
- 范围按索引元素下标校验（`firstIndex >= 0`、`indexCount > 0`、区间不超出索引数量），非法配置抛错；
- 非索引几何体设置非空 `subMeshes` 时告警并忽略；
- 子网格不改变顶点布局，不进入 `getPipelineSignature()`；多个子网格可复用同一材质管线；
- `passMaterials` 仍按整几何体执行额外绘制趟，不随 `subMeshes` 拆分；
- `InstanceBinding` 等 `RenderableGeometry` 包装器必须转发 `subMeshes`。

## Extended by

- [`AbstractIndexedGeometry`](../../abstract-indexed-geometry/classes/AbstractIndexedGeometry.md)
- [`BaseLineGeometry`](../../base-line-geometry/classes/BaseLineGeometry.md)
- [`BasePointsGeometry`](../../base-points-geometry/classes/BasePointsGeometry.md)

## Implements

- [`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md)

## Constructors

### Constructor

> **new AbstractGeometry**(`config?`): `AbstractGeometry`

Defined in: [src/geometry/abstract-geometry.ts:67](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L67)

#### Parameters

##### config?

`Partial`\<[`AbstractGeometryConfig`](../interfaces/AbstractGeometryConfig.md)\> = `{}`

#### Returns

`AbstractGeometry`

## Properties

### aabb

> `readonly` **aabb**: [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/geometry/abstract-geometry.ts:65](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L65)

本地模型轴对齐包围盒（用于阴影范围计算）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`aabb`](../../renderable-geometry/interfaces/RenderableGeometry.md#aabb)

***

### boundingSphere

> `readonly` **boundingSphere**: [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/geometry/abstract-geometry.ts:50](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L50)

本地模型包围球（用于视锥剔除）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`boundingSphere`](../../renderable-geometry/interfaces/RenderableGeometry.md#boundingsphere)

***

### id

> `readonly` **id**: `string`

Defined in: [src/geometry/abstract-geometry.ts:47](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L47)

***

### instanceCount

> **instanceCount**: `number` = `1`

Defined in: [src/geometry/abstract-geometry.ts:48](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L48)

本次绘制的实例数；非实例化几何体为 1

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`instanceCount`](../../renderable-geometry/interfaces/RenderableGeometry.md#instancecount)

***

### POSITION\_LOCATION

> `readonly` `static` **POSITION\_LOCATION**: [`POSITION`](../../../constant/enumerations/VERTEX_ATTRIBUTE_LOCATION.md#position) = `VERTEX_ATTRIBUTE_LOCATION.POSITION`

Defined in: [src/geometry/abstract-geometry.ts:92](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L92)

***

### POSITION\_LOCATION\_KEY

> `readonly` `static` **POSITION\_LOCATION\_KEY**: `"positionLocation"` = `'positionLocation'`

Defined in: [src/geometry/abstract-geometry.ts:93](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L93)

## Accessors

### hasInstanceColor

#### Get Signature

> **get** **hasInstanceColor**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:229](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L229)

是否携带每实例颜色；几何体本身不承载实例状态，固定为 false

##### Returns

`boolean`

是否携带每实例颜色（决定 USE_INSTANCE_COLOR 编译开关与实例布局 stride）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`hasInstanceColor`](../../renderable-geometry/interfaces/RenderableGeometry.md#hasinstancecolor)

***

### hasTangents

#### Get Signature

> **get** **hasTangents**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:219](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L219)

是否携带切线数据；非网格几何体固定为 false（网格几何体按实际数据覆盖）

##### Returns

`boolean`

是否携带切线数据（决定 USE_TANGENT 编译开关）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`hasTangents`](../../renderable-geometry/interfaces/RenderableGeometry.md#hastangents)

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

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`hasVertexColors`](../../renderable-geometry/interfaces/RenderableGeometry.md#hasvertexcolors)

***

### initialized

#### Get Signature

> **get** **initialized**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:254](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L254)

##### Returns

`boolean`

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

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`isInstanced`](../../renderable-geometry/interfaces/RenderableGeometry.md#isinstanced)

***

### isSkinned

#### Get Signature

> **get** **isSkinned**(): `boolean`

Defined in: [src/geometry/abstract-geometry.ts:214](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L214)

是否为蒙皮网格几何体（携带骨骼索引/权重）

##### Returns

`boolean`

是否蒙皮网格（携带骨骼索引/权重）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`isSkinned`](../../renderable-geometry/interfaces/RenderableGeometry.md#isskinned)

***

### morphTargetCount

#### Get Signature

> **get** **morphTargetCount**(): `number`

Defined in: [src/geometry/abstract-geometry.ts:243](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L243)

是否包含 morph target；非网格几何体固定为 0

##### Returns

`number`

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:250](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L250)

##### Returns

`string`

***

### positions

#### Get Signature

> **get** **positions**(): `Float32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/abstract-geometry.ts:256](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L256)

##### Returns

`Float32Array`\<`ArrayBufferLike`\>

***

### subMeshes

#### Get Signature

> **get** **subMeshes**(): readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:106](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L106)

当前子网格 / 材质分段（只读视图）。

##### Remarks

空数组表示未声明分段（按整几何体单材质绘制）。
返回内部只读数组以避免渲染热路径分配；修改请使用 [setSubMeshes](#setsubmeshes) / [clearSubMeshes](#clearsubmeshes)。

##### Returns

readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

可选的子网格 / 材质分段描述。

#### Remarks

未提供或为空数组时：保持单材质、整几何体一次绘制；
非空时：每个子网格提供索引绘制区间与 `materialIndex`（映射组件材质数组）。
仅索引几何体有效；范围校验与字段语义见 [GeometrySubMesh](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)。

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`subMeshes`](../../renderable-geometry/interfaces/RenderableGeometry.md#submeshes)

***

### vertexBuffers

#### Get Signature

> **get** **vertexBuffers**(): [`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

Defined in: [src/geometry/abstract-geometry.ts:258](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L258)

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

##### Returns

[`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`vertexBuffers`](../../renderable-geometry/interfaces/RenderableGeometry.md#vertexbuffers)

***

### vertexCount

#### Get Signature

> **get** **vertexCount**(): `number`

Defined in: [src/geometry/abstract-geometry.ts:95](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L95)

顶点数

##### Returns

`number`

顶点数

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`vertexCount`](../../renderable-geometry/interfaces/RenderableGeometry.md#vertexcount)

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

***

### clearSubMeshes()

> **clearSubMeshes**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:188](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L188)

清除子网格 / 材质分段，恢复整几何体单材质绘制语义。

#### Returns

`void`

***

### clone()

> **clone**(): `AbstractGeometry` \| `null`

Defined in: [src/geometry/abstract-geometry.ts:313](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L313)

创建可独立变形的几何体副本（morph 等实例级数据需要）。
默认不支持克隆，返回 null。

#### Returns

`AbstractGeometry` \| `null`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:317](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L317)

#### Returns

`void`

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

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`gatherGPUBuffers`](../../renderable-geometry/interfaces/RenderableGeometry.md#gathergpubuffers)

***

### getPipelineSignature()

> **getPipelineSignature**(): `string`

Defined in: [src/geometry/abstract-geometry.ts:266](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L266)

顶点输入布局签名，用于管线缓存键。
布局在 initWebGPUBuffers 之后不再变化，缓存可避免每帧每个 draw 重建字符串。

#### Returns

`string`

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`getPipelineSignature`](../../renderable-geometry/interfaces/RenderableGeometry.md#getpipelinesignature)

***

### getVertexBufferLayouts()

> **getVertexBufferLayouts**(): `GPUVertexBufferLayout`[]

Defined in: [src/geometry/abstract-geometry.ts:305](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L305)

顶点缓冲布局（顺序与 gatherGPUBuffers() 一致）

#### Returns

`GPUVertexBufferLayout`[]

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`getVertexBufferLayouts`](../../renderable-geometry/interfaces/RenderableGeometry.md#getvertexbufferlayouts)

***

### initWebGPUBufferAsync()

> **initWebGPUBufferAsync**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:288](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L288)

#### Returns

`void`

***

### initWebGPUBuffers()

> **initWebGPUBuffers**(): `void`

Defined in: [src/geometry/abstract-geometry.ts:292](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L292)

#### Returns

`void`

***

### setSubMeshes()

> **setSubMeshes**(`subMeshes`): `void`

Defined in: [src/geometry/abstract-geometry.ts:122](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L122)

设置子网格 / 材质分段；传入 `null` / `undefined` / 空数组等价于 [clearSubMeshes](#clearsubmeshes)。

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
