[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-buffer](../README.md) / ParticleBuffer

# Class: ParticleBuffer

Defined in: [src/particle/particle-buffer.ts:116](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L116)

粒子实例缓冲：持有交错后备数组及其 GPU 缓冲。

关键设计（与 InstanceBuffer 保持一致）：
 - CPU 后备数组同时是 GPUBufferResource 的重建数据源，设备丢失恢复时整缓冲回放；
 - 容量按 2 倍增长，扩容重建 GPU 缓冲但保留数据；布局不变，管线无需重建；
 - 渲染数据由发射器每帧整段重写，因此一次性提交 `[0, count)` 区间；
 - GPU 缓冲惰性创建：纯 CPU 模拟（单测/预热）不触发设备访问。

## Implements

- [`ParticleInstanceSource`](../interfaces/ParticleInstanceSource.md)

## Constructors

### Constructor

> **new ParticleBuffer**(`config?`): `ParticleBuffer`

Defined in: [src/particle/particle-buffer.ts:128](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L128)

#### Parameters

##### config?

`Partial`\<[`ParticleBufferConfig`](../interfaces/ParticleBufferConfig.md)\> = `{}`

#### Returns

`ParticleBuffer`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/particle/particle-buffer.ts:117](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L117)

## Accessors

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [src/particle/particle-buffer.ts:135](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L135)

容量（最大粒子数）

##### Returns

`number`

***

### contentRevision

#### Get Signature

> **get** **contentRevision**(): `number`

Defined in: [src/particle/particle-buffer.ts:145](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L145)

数据变更版本号（供组件/调试侧判断是否需要重算）

##### Returns

`number`

***

### count

#### Get Signature

> **get** **count**(): `number`

Defined in: [src/particle/particle-buffer.ts:140](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L140)

存活粒子数（参与绘制的数量）

##### Returns

`number`

参与绘制的实例数

#### Implementation of

[`ParticleInstanceSource`](../interfaces/ParticleInstanceSource.md).[`count`](../interfaces/ParticleInstanceSource.md#count)

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/particle/particle-buffer.ts:155](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L155)

是否已销毁

##### Returns

`boolean`

***

### floats

#### Get Signature

> **get** **floats**(): `Float32Array`

Defined in: [src/particle/particle-buffer.ts:160](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L160)

交错后备数组（发射器在模块内直接写入）

##### Returns

`Float32Array`

***

### gpuBuffer

#### Get Signature

> **get** **gpuBuffer**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\>

Defined in: [src/particle/particle-buffer.ts:165](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L165)

当前 GPU 缓冲（惰性创建；未创建或已销毁时为 null）

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\>

***

### hasPendingUpload

#### Get Signature

> **get** **hasPendingUpload**(): `boolean`

Defined in: [src/particle/particle-buffer.ts:150](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L150)

是否有脏数据待提交

##### Returns

`boolean`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/particle/particle-buffer.ts:286](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L286)

#### Returns

`void`

***

### flush()

> **flush**(): `number`

Defined in: [src/particle/particle-buffer.ts:258](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L258)

提交累积的脏区。

#### Returns

`number`

本次上传的字节数（0 表示无脏数据）

***

### getSource()

> **getSource**(): [`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

Defined in: [src/particle/particle-buffer.ts:170](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L170)

顶点输入源（容量增长后始终返回最新缓冲）

#### Returns

[`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

#### Implementation of

[`ParticleInstanceSource`](../interfaces/ParticleInstanceSource.md).[`getSource`](../interfaces/ParticleInstanceSource.md#getsource)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/particle/particle-buffer.ts:279](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L279)

手动重建 GPU 缓冲并整缓冲回放当前后备数据。
设备丢失恢复由 `ResourceManager.recreateAll()` 走同一条路径。

#### Returns

`void`

***

### reserve()

> **reserve**(`minCapacity`): `void`

Defined in: [src/particle/particle-buffer.ts:201](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L201)

确保容量不小于 minCapacity；不足时按 2 倍增长并重建 GPU 缓冲（保留已有数据）。
布局（stride/attributes）不变，因此不会导致渲染管线重建。

#### Parameters

##### minCapacity

`number`

#### Returns

`void`

***

### setCount()

> **setCount**(`count`): `void`

Defined in: [src/particle/particle-buffer.ts:185](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L185)

设置存活粒子数，并把 `[0, count)` 标记为脏区。
超过容量时自动扩容（新纳入区域内容未定义，需调用方自行写入）。

#### Parameters

##### count

`number`

#### Returns

`void`
