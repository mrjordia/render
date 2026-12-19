[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/instance-buffer](../README.md) / InstanceBuffer

# Class: InstanceBuffer

Defined in: [src/geometry/instance-buffer.ts:94](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L94)

实例数据缓冲：持有"每实例矩阵（可选颜色）"的 CPU 后备数组及其 GPU 缓冲。

关键设计：
 - 后备数组同时作为 GPUBufferResource 的重建数据源：设备丢失恢复后自动回放当前内容，
   不会退回构造时的初始数据；
 - 容量按 2 倍增长，扩容时重建 GPU 缓冲并保留已有实例数据（布局不变，管线无需重建）；
 - 写入只累积脏区间，`flush()` 按区间提交，避免每帧全量上传；
 - 缓冲生命周期由本对象独占，几何体与管线只通过 RenderableGeometry 读取它。

## Implements

- [`InstanceSource`](../interfaces/InstanceSource.md)

## Constructors

### Constructor

> **new InstanceBuffer**(`config?`): `InstanceBuffer`

Defined in: [src/geometry/instance-buffer.ts:116](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L116)

#### Parameters

##### config?

`Partial`\<[`InstanceBufferConfig`](../interfaces/InstanceBufferConfig.md)\> = `{}`

#### Returns

`InstanceBuffer`

## Properties

### colorSpace

> `readonly` **colorSpace**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/geometry/instance-buffer.ts:98](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L98)

每实例颜色输入空间；默认 SRGB。

#### Implementation of

[`InstanceSource`](../interfaces/InstanceSource.md).[`colorSpace`](../interfaces/InstanceSource.md#colorspace)

***

### name

> `readonly` **name**: `string`

Defined in: [src/geometry/instance-buffer.ts:96](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L96)

## Accessors

### byteLength

#### Get Signature

> **get** **byteLength**(): `number`

Defined in: [src/geometry/instance-buffer.ts:173](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L173)

GPU 缓冲的分配字节数（= capacity × strideBytes）

##### Returns

`number`

***

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [src/geometry/instance-buffer.ts:140](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L140)

容量（最大实例数）

##### Returns

`number`

***

### contentRevision

#### Get Signature

> **get** **contentRevision**(): `number`

Defined in: [src/geometry/instance-buffer.ts:153](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L153)

实例矩阵/数量变更版本号。
组件侧据此判断聚合包围体是否需要重算（颜色变更不计入）。

##### Returns

`number`

***

### count

#### Get Signature

> **get** **count**(): `number`

Defined in: [src/geometry/instance-buffer.ts:145](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L145)

有效实例数（参与绘制的数量，可小于容量）

##### Returns

`number`

有效实例数

#### Implementation of

[`InstanceSource`](../interfaces/InstanceSource.md).[`count`](../interfaces/InstanceSource.md#count)

***

### gpuBuffer

#### Get Signature

> **get** **gpuBuffer**(): `GPUBuffer`

Defined in: [src/geometry/instance-buffer.ts:178](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L178)

当前 GPU 缓冲（设备恢复后自动指向新缓冲）

##### Returns

`GPUBuffer`

***

### strideBytes

#### Get Signature

> **get** **strideBytes**(): `number`

Defined in: [src/geometry/instance-buffer.ts:168](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L168)

每实例占用的字节数（64B / 80B）

##### Returns

`number`

每实例字节数（64 / 80）

#### Implementation of

[`InstanceSource`](../interfaces/InstanceSource.md).[`strideBytes`](../interfaces/InstanceSource.md#stridebytes)

***

### strideFloats

#### Get Signature

> **get** **strideFloats**(): `number`

Defined in: [src/geometry/instance-buffer.ts:163](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L163)

每实例占用的 float 数量

##### Returns

`number`

***

### withColor

#### Get Signature

> **get** **withColor**(): `boolean`

Defined in: [src/geometry/instance-buffer.ts:158](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L158)

是否包含每实例颜色

##### Returns

`boolean`

是否包含每实例颜色

#### Implementation of

[`InstanceSource`](../interfaces/InstanceSource.md).[`withColor`](../interfaces/InstanceSource.md#withcolor)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/geometry/instance-buffer.ts:414](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L414)

#### Returns

`void`

***

### flush()

> **flush**(): `number`

Defined in: [src/geometry/instance-buffer.ts:399](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L399)

把累积的脏区间提交到 GPU。

#### Returns

`number`

本次上传的字节数（0 表示无脏数据）

***

### getColorAt()

> **getColorAt**(`index`, `out`): [`Color4`](../../../math/color4/classes/Color4.md)

Defined in: [src/geometry/instance-buffer.ts:343](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L343)

读取单个实例颜色（需构造时 withColor = true；用于调试/测试）

#### Parameters

##### index

`number`

##### out

[`Color4`](../../../math/color4/classes/Color4.md)

#### Returns

[`Color4`](../../../math/color4/classes/Color4.md)

***

### getLayout()

> **getLayout**(): `GPUVertexBufferLayout`

Defined in: [src/geometry/instance-buffer.ts:183](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L183)

实例顶点布局（每次返回副本，供管线描述使用）

#### Returns

`GPUVertexBufferLayout`

#### Implementation of

[`InstanceSource`](../interfaces/InstanceSource.md).[`getLayout`](../interfaces/InstanceSource.md#getlayout)

***

### getMatrixAt()

> **getMatrixAt**(`index`, `out`): [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/geometry/instance-buffer.ts:316](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L316)

读取单个实例矩阵到 out（用于聚合包围体、拾取等 CPU 侧计算）

#### Parameters

##### index

`number`

##### out

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

#### Returns

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

***

### getSource()

> **getSource**(): [`DynamicVertexInputSource`](../../vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

Defined in: [src/geometry/instance-buffer.ts:193](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L193)

供 VertexInputBundle 等外部持有方读取的只读数据源

#### Returns

[`DynamicVertexInputSource`](../../vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

#### Implementation of

[`InstanceSource`](../interfaces/InstanceSource.md).[`getSource`](../interfaces/InstanceSource.md#getsource)

***

### pushMatrix()

> **pushMatrix**(`matrix`): `number`

Defined in: [src/geometry/instance-buffer.ts:307](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L307)

追加一个实例矩阵，返回其下标

#### Parameters

##### matrix

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

#### Returns

`number`

***

### recreate()

> **recreate**(): `void`

Defined in: [src/geometry/instance-buffer.ts:425](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L425)

手动重建 GPU 缓冲并整缓冲回放当前后备数据。

引擎的设备丢失恢复由 `ResourceManager.recreateAll()` 走同一条路径
（`GPUBufferResource.recreate()` → 用后备数组重新上传）；
本方法提供给需要独立控制恢复时机的调用方与单测使用。

#### Returns

`void`

***

### reserve()

> **reserve**(`minCapacity`): `void`

Defined in: [src/geometry/instance-buffer.ts:215](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L215)

确保容量不小于 minCapacity；不足时按 2 倍增长并重建 GPU 缓冲（保留已有数据）。
布局（stride/attributes）不变，因此不会导致渲染管线重建。

#### Parameters

##### minCapacity

`number`

#### Returns

`void`

***

### setColorAt()

> **setColorAt**(`index`, `color`): `void`

Defined in: [src/geometry/instance-buffer.ts:324](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L324)

写入单个实例颜色（需构造时 withColor = true）

#### Parameters

##### index

`number`

##### color

[`Color4`](../../../math/color4/classes/Color4.md)

#### Returns

`void`

***

### setColorRGBAAt()

> **setColorRGBAAt**(`index`, `r`, `g`, `b`, `a`): `void`

Defined in: [src/geometry/instance-buffer.ts:329](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L329)

写入单个实例颜色分量（需构造时 withColor = true）

#### Parameters

##### index

`number`

##### r

`number`

##### g

`number`

##### b

`number`

##### a

`number`

#### Returns

`void`

***

### setCount()

> **setCount**(`count`): `void`

Defined in: [src/geometry/instance-buffer.ts:201](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L201)

设置有效实例数。
超过容量时自动扩容（新纳入的实例矩阵为未定义内容，需调用方自行写入）。

#### Parameters

##### count

`number`

#### Returns

`void`

***

### setMatrixAt()

> **setMatrixAt**(`index`, `matrix`): `void`

Defined in: [src/geometry/instance-buffer.ts:258](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L258)

写入单个实例的世界矩阵

#### Parameters

##### index

`number`

##### matrix

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

#### Returns

`void`

***

### setMatrixElementsAt()

> **setMatrixElementsAt**(`index`, `elements`): `void`

Defined in: [src/geometry/instance-buffer.ts:263](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L263)

写入单个实例的世界矩阵（列主序 16 个元素）

#### Parameters

##### index

`number`

##### elements

`ArrayLike`\<`number`\>

#### Returns

`void`

***

### updateColors()

> **updateColors**(`data`, `instanceOffset?`): `void`

Defined in: [src/geometry/instance-buffer.ts:361](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L361)

批量写入实例颜色（需构造时 withColor = true）。
数据按实例顺序平铺，长度必须是 4 的倍数；超出容量时自动扩容。

#### Parameters

##### data

`Float32Array`

##### instanceOffset?

`number` = `0`

起始实例下标

#### Returns

`void`

***

### updateMatrices()

> **updateMatrices**(`data`, `instanceOffset?`): `void`

Defined in: [src/geometry/instance-buffer.ts:280](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/geometry/instance-buffer.ts#L280)

批量写入实例矩阵（列主序平铺，长度必须是 16 的倍数）。

#### Parameters

##### data

`Float32Array`

##### instanceOffset?

`number` = `0`

起始实例下标

#### Returns

`void`
