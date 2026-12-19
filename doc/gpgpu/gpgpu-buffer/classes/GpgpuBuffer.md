[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-buffer](../README.md) / GpgpuBuffer

# Class: GpgpuBuffer

Defined in: [src/gpgpu/gpgpu-buffer.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L51)

通用计算缓冲（CPU 后备 + GPU storage 缓冲）。

设计要点（沿用 `particle-buffer.ts` 的成熟范式，去掉粒子领域语义）：
 - **惰性创建**：构造不动 GPU；首次访问 `gpuBuffer` / `getSource()` / `revision` 或存在 GPU 资源时写入才创建；
 - **CPU 后备即重建数据源**：容量增长与设备丢失恢复都由后备数组整块回放；
 - **2 倍扩容**：扩容只替换 `GPUBuffer`，`stride` / 顶点布局不变，不触发管线重建；
 - **revision**：底层 `GPUBuffer` 对象变化（扩容 / 设备恢复 / 手动 recreate）即自增，供 BindGroup 缓存失效；
 - **零依赖消费**：`getSource()` 直接满足 `DynamicVertexInputSource`，可挂到
   `VertexInputBundle.addDynamicEntry()` 做 GPU 驱动实例化。

限制：不做脏区跟踪（每次 `write` 立即上传）；GPU 侧写入的内容不会回写到 CPU 后备，
因此设备丢失后 GPU 计算结果是零值（需由作业首帧重新初始化，与 GPU 粒子后端一致）。

## Extended by

- [`GpgpuIndirectArgs`](../../gpgpu-indirect/classes/GpgpuIndirectArgs.md)

## Constructors

### Constructor

> **new GpgpuBuffer**(`config`): `GpgpuBuffer`

Defined in: [src/gpgpu/gpgpu-buffer.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L64)

#### Parameters

##### config

[`GpgpuBufferConfig`](../interfaces/GpgpuBufferConfig.md)

#### Returns

`GpgpuBuffer`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/gpgpu/gpgpu-buffer.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L52)

***

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-buffer.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L53)

***

### stride

> `readonly` **stride**: `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L54)

## Accessors

### byteLength

#### Get Signature

> **get** **byteLength**(): `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L96)

缓冲总字节数

##### Returns

`number`

***

### bytes

#### Get Signature

> **get** **bytes**(): `Uint8Array`

Defined in: [src/gpgpu/gpgpu-buffer.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L101)

CPU 后备数组（只读语义；供调试与 CPU 参考实现读取，修改请走 `write`）

##### Returns

`Uint8Array`

***

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L91)

容量（元素个数）

##### Returns

`number`

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-buffer.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L106)

是否已销毁

##### Returns

`boolean`

***

### gpuBuffer

#### Get Signature

> **get** **gpuBuffer**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\>

Defined in: [src/gpgpu/gpgpu-buffer.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L111)

底层 GPUBuffer（惰性创建；销毁后为 null）

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\>

***

### revision

#### Get Signature

> **get** **revision**(): `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L118)

资源版本号：底层 GPUBuffer 变化即自增

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-buffer.ts:199](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L199)

#### Returns

`void`

***

### getSource()

> **getSource**(): [`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

Defined in: [src/gpgpu/gpgpu-buffer.ts:128](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L128)

顶点输入源（扩容 / 设备恢复后始终返回最新缓冲）

#### Returns

[`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-buffer.ts:192](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L192)

手动重建底层缓冲并整块回放后备数据（设备丢失恢复由 ResourceManager 统一驱动）

#### Returns

`void`

***

### reserve()

> **reserve**(`minCapacity`): `void`

Defined in: [src/gpgpu/gpgpu-buffer.ts:170](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L170)

确保容量不小于 `minCapacity`；不足时按 2 倍增长。
扩容保留已有数据；若 GPU 缓冲已创建，则立即按新容量重建（布局不变，管线无需重建）。

#### Parameters

##### minCapacity

`number`

#### Returns

`void`

***

### write()

> **write**(`data`, `elementOffset?`): `void`

Defined in: [src/gpgpu/gpgpu-buffer.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L137)

写入一段数据。

#### Parameters

##### data

`ArrayBufferView`

数据视图（byteLength 必须为 4 的倍数）

##### elementOffset?

`number` = `0`

目标元素偏移（按 `stride` 换算成字节偏移）

#### Returns

`void`
