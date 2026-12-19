[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/instance-binding](../README.md) / InstanceBinding

# Class: InstanceBinding

Defined in: [src/geometry/instance-binding.ts:34](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L34)

实例化绑定：把"可共享的几何体"与"批独占的实例缓冲"组合成一次绘制的顶点输入。

设计要点：
 - **不复制基础顶点数据**：布局与缓冲都是"基础几何体 + 实例槽"的拼接，因此同一份
   几何体可被多个批次复用；
 - **不污染几何体包围体**：`boundingSphere` / `aabb` 原样沿用几何体（本地模型空间），
   实例批的聚合包围体由组件侧计算；
 - **槽位顺序即绑定顺序**：`getVertexBufferLayouts()` 与 `gatherGPUBuffers()` 都是
   "基础几何体槽位（0..n-1）→ 实例槽（n）"，渲染层按返回顺序直接绑定；
 - **`subMeshes` 原样转发**：基础几何体的材质分段在实例化批次中保持可用，
   渲染 / 阴影 / 拾取可继续按子网格范围与材质槽处理；空数组表示整几何体单材质绘制；
 - 实例矩阵语义为"批内局部矩阵"：`world = transform.world * instanceMatrix`，
   与 three.js `InstancedMesh`、Babylon `InstancedMesh` 一致。

管线缓存键包含实例布局（stride），因此"带颜色 / 不带颜色"会得到不同管线。

## Implements

- [`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md)

## Constructors

### Constructor

> **new InstanceBinding**(`base`, `instances`): `InstanceBinding`

Defined in: [src/geometry/instance-binding.ts:43](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L43)

#### Parameters

##### base

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md)

要复用的基础几何体

##### instances

[`InstanceSource`](../../instance-buffer/interfaces/InstanceSource.md)

批独占的实例数据源

#### Returns

`InstanceBinding`

## Accessors

### aabb

#### Get Signature

> **get** **aabb**(): [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/geometry/instance-binding.ts:69](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L69)

基础几何体的 AABB（本地模型空间，不随实例扩张）。

##### Returns

[`Aabb`](../../../math/aabb/classes/Aabb.md)

本地模型轴对齐包围盒（用于阴影范围计算）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`aabb`](../../renderable-geometry/interfaces/RenderableGeometry.md#aabb)

***

### baseGeometry

#### Get Signature

> **get** **baseGeometry**(): [`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md)

Defined in: [src/geometry/instance-binding.ts:49](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L49)

被封装的共享几何体

##### Returns

[`AbstractGeometry`](../../abstract-geometry/classes/AbstractGeometry.md)

***

### boundingSphere

#### Get Signature

> **get** **boundingSphere**(): [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/geometry/instance-binding.ts:64](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L64)

基础几何体的世界前包围球（本地模型空间，不随实例扩张）。

##### Returns

[`Sphere`](../../../math/sphere/classes/Sphere.md)

本地模型包围球（用于视锥剔除）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`boundingSphere`](../../renderable-geometry/interfaces/RenderableGeometry.md#boundingsphere)

***

### hasInstanceColor

#### Get Signature

> **get** **hasInstanceColor**(): `boolean`

Defined in: [src/geometry/instance-binding.ts:104](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L104)

实例数据是否含每实例颜色。

##### Returns

`boolean`

是否携带每实例颜色（决定 USE_INSTANCE_COLOR 编译开关与实例布局 stride）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`hasInstanceColor`](../../renderable-geometry/interfaces/RenderableGeometry.md#hasinstancecolor)

***

### hasTangents

#### Get Signature

> **get** **hasTangents**(): `boolean`

Defined in: [src/geometry/instance-binding.ts:94](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L94)

基础几何体是否含切线。

##### Returns

`boolean`

是否携带切线数据（决定 USE_TANGENT 编译开关）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`hasTangents`](../../renderable-geometry/interfaces/RenderableGeometry.md#hastangents)

***

### hasVertexColors

#### Get Signature

> **get** **hasVertexColors**(): `boolean`

Defined in: [src/geometry/instance-binding.ts:99](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L99)

基础几何体是否含每顶点颜色。

##### Returns

`boolean`

是否携带每顶点颜色（与 `USE_VERTEX_COLOR` 编译开关对应）。
语义：线性值，rgb 与材质 albedo 相乘；alpha 是否参与由材质开关决定。

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`hasVertexColors`](../../renderable-geometry/interfaces/RenderableGeometry.md#hasvertexcolors)

***

### indexBuffer

#### Get Signature

> **get** **indexBuffer**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../vertex-input-bundle/interfaces/IndexInfo.md)\>

Defined in: [src/geometry/instance-binding.ts:120](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L120)

索引信息（兼容非索引几何体，可能为 null）。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../../vertex-input-bundle/interfaces/IndexInfo.md)\>

索引缓冲信息；非索引几何体为 undefined

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`indexBuffer`](../../renderable-geometry/interfaces/RenderableGeometry.md#indexbuffer)

***

### indexCount

#### Get Signature

> **get** **indexCount**(): `number`

Defined in: [src/geometry/instance-binding.ts:125](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L125)

索引数量。

##### Returns

`number`

索引数量；非索引几何体为 undefined

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`indexCount`](../../renderable-geometry/interfaces/RenderableGeometry.md#indexcount)

***

### indexFormat

#### Get Signature

> **get** **indexFormat**(): `GPUIndexFormat` \| `undefined`

Defined in: [src/geometry/instance-binding.ts:130](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L130)

索引格式。

##### Returns

`GPUIndexFormat` \| `undefined`

索引格式；非索引几何体为 undefined

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`indexFormat`](../../renderable-geometry/interfaces/RenderableGeometry.md#indexformat)

***

### instanceBuffer

#### Get Signature

> **get** **instanceBuffer**(): [`InstanceSource`](../../instance-buffer/interfaces/InstanceSource.md)

Defined in: [src/geometry/instance-binding.ts:54](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L54)

批独占的实例数据源（CPU InstanceBuffer 或 GPU 计算写入的实例缓冲）

##### Returns

[`InstanceSource`](../../instance-buffer/interfaces/InstanceSource.md)

***

### instanceColorSpace

#### Get Signature

> **get** **instanceColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/geometry/instance-binding.ts:109](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L109)

每实例颜色的颜色空间（默认 sRGB）。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

每实例颜色的输入空间；省略按 SRGB 处理。

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`instanceColorSpace`](../../renderable-geometry/interfaces/RenderableGeometry.md#instancecolorspace)

***

### instanceCount

#### Get Signature

> **get** **instanceCount**(): `number`

Defined in: [src/geometry/instance-binding.ts:79](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L79)

实例数量。

##### Returns

`number`

本次绘制的实例数；非实例化几何体为 1

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`instanceCount`](../../renderable-geometry/interfaces/RenderableGeometry.md#instancecount)

***

### instanceSlot

#### Get Signature

> **get** **instanceSlot**(): `number`

Defined in: [src/geometry/instance-binding.ts:59](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L59)

实例槽位下标（= 基础几何体槽位数量）

##### Returns

`number`

***

### isInstanced

#### Get Signature

> **get** **isInstanced**(): `boolean`

Defined in: [src/geometry/instance-binding.ts:89](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L89)

恒为 `true`（本类表示实例化几何）。

##### Returns

`boolean`

是否通过实例缓冲扩展（实例绑定为 true；几何体本身默认为 false）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`isInstanced`](../../renderable-geometry/interfaces/RenderableGeometry.md#isinstanced)

***

### isSkinned

#### Get Signature

> **get** **isSkinned**(): `boolean`

Defined in: [src/geometry/instance-binding.ts:84](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L84)

基础几何体是否为蒙皮。

##### Returns

`boolean`

是否蒙皮网格（携带骨骼索引/权重）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`isSkinned`](../../renderable-geometry/interfaces/RenderableGeometry.md#isskinned)

***

### subMeshes

#### Get Signature

> **get** **subMeshes**(): readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/instance-binding.ts:135](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L135)

基础几何体的子网格 / 材质分段（原样转发；空数组表示整几何体单材质绘制）。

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

Defined in: [src/geometry/instance-binding.ts:114](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L114)

顶点缓冲：基础几何体各槽位 + 末尾实例缓冲。

##### Returns

[`VertexBuffer`](../../vertex-input-bundle/interfaces/VertexBuffer.md)[]

顶点缓冲列表（顺序与 getVertexBufferLayouts() 一致）

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`vertexBuffers`](../../renderable-geometry/interfaces/RenderableGeometry.md#vertexbuffers)

***

### vertexCount

#### Get Signature

> **get** **vertexCount**(): `number`

Defined in: [src/geometry/instance-binding.ts:74](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L74)

顶点数（仅基础几何体）。

##### Returns

`number`

顶点数

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`vertexCount`](../../renderable-geometry/interfaces/RenderableGeometry.md#vertexcount)

## Methods

### gatherGPUBuffers()

> **gatherGPUBuffers**(`out`): `number`

Defined in: [src/geometry/instance-binding.ts:160](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L160)

收集本次绘制要绑定的 GPU 缓冲：基础几何体各槽位 + 末尾实例缓冲。

#### Parameters

##### out

(`GPUBuffer` \| `undefined`)[]

写入缓冲的数组

#### Returns

`number`

使用的槽位数量

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`gatherGPUBuffers`](../../renderable-geometry/interfaces/RenderableGeometry.md#gathergpubuffers)

***

### getPipelineSignature()

> **getPipelineSignature**(): `string`

Defined in: [src/geometry/instance-binding.ts:143](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L143)

获取管线签名（基础几何体签名 + 实例 stride；带不带颜色会得到不同签名）。

#### Returns

`string`

管线签名

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`getPipelineSignature`](../../renderable-geometry/interfaces/RenderableGeometry.md#getpipelinesignature)

***

### getVertexBufferLayouts()

> **getVertexBufferLayouts**(): `GPUVertexBufferLayout`[]

Defined in: [src/geometry/instance-binding.ts:151](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/instance-binding.ts#L151)

顶点缓冲布局：基础几何体各槽位 + 末尾实例槽。

#### Returns

`GPUVertexBufferLayout`[]

顶点缓冲布局数组

#### Implementation of

[`RenderableGeometry`](../../renderable-geometry/interfaces/RenderableGeometry.md).[`getVertexBufferLayouts`](../../renderable-geometry/interfaces/RenderableGeometry.md#getvertexbufferlayouts)
