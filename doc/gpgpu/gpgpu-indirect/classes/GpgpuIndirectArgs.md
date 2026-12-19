[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-indirect](../README.md) / GpgpuIndirectArgs

# Class: GpgpuIndirectArgs

Defined in: [src/gpgpu/gpgpu-indirect.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-indirect.ts#L23)

间接 dispatch 参数缓冲（`dispatchWorkgroupsIndirect`）。

布局与 WebGPU 规范一致，16 B、4 个 u32：`x / y / z / 保留`。
用途：
 - CPU 写入固定规模（`setDispatchSize`）；
 - 或由计算着色器写入（`COPY_SRC`/`STORAGE`），实现"由 GPU 决定工作量"。

创建用途 = 基类默认用途 + `INDIRECT`（惰性求值，Node 单测环境无 `GPUBufferUsage` 全局）。

## Extends

- [`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)

## Constructors

### Constructor

> **new GpgpuIndirectArgs**(`config?`): `GpgpuIndirectArgs`

Defined in: [src/gpgpu/gpgpu-indirect.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-indirect.ts#L27)

#### Parameters

##### config?

[`GpgpuIndirectArgsConfig`](../type-aliases/GpgpuIndirectArgsConfig.md) = `{}`

配置（名称 / 用途；stride 与 capacity 固定，不可覆盖）

#### Returns

`GpgpuIndirectArgs`

#### Overrides

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`constructor`](../../gpgpu-buffer/classes/GpgpuBuffer.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/gpgpu/gpgpu-buffer.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L52)

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`id`](../../gpgpu-buffer/classes/GpgpuBuffer.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-buffer.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L53)

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`name`](../../gpgpu-buffer/classes/GpgpuBuffer.md#name)

***

### stride

> `readonly` **stride**: `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L54)

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`stride`](../../gpgpu-buffer/classes/GpgpuBuffer.md#stride)

## Accessors

### byteLength

#### Get Signature

> **get** **byteLength**(): `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L96)

缓冲总字节数

##### Returns

`number`

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`byteLength`](../../gpgpu-buffer/classes/GpgpuBuffer.md#bytelength)

***

### bytes

#### Get Signature

> **get** **bytes**(): `Uint8Array`

Defined in: [src/gpgpu/gpgpu-buffer.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L101)

CPU 后备数组（只读语义；供调试与 CPU 参考实现读取，修改请走 `write`）

##### Returns

`Uint8Array`

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`bytes`](../../gpgpu-buffer/classes/GpgpuBuffer.md#bytes)

***

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L91)

容量（元素个数）

##### Returns

`number`

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`capacity`](../../gpgpu-buffer/classes/GpgpuBuffer.md#capacity)

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-buffer.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L106)

是否已销毁

##### Returns

`boolean`

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`destroyed`](../../gpgpu-buffer/classes/GpgpuBuffer.md#destroyed)

***

### gpuBuffer

#### Get Signature

> **get** **gpuBuffer**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\>

Defined in: [src/gpgpu/gpgpu-buffer.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L111)

底层 GPUBuffer（惰性创建；销毁后为 null）

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\>

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`gpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md#gpubuffer)

***

### revision

#### Get Signature

> **get** **revision**(): `number`

Defined in: [src/gpgpu/gpgpu-buffer.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L118)

资源版本号：底层 GPUBuffer 变化即自增

##### Returns

`number`

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`revision`](../../gpgpu-buffer/classes/GpgpuBuffer.md#revision)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-buffer.ts:199](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L199)

#### Returns

`void`

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`destroy`](../../gpgpu-buffer/classes/GpgpuBuffer.md#destroy)

***

### getSource()

> **getSource**(): [`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

Defined in: [src/gpgpu/gpgpu-buffer.ts:128](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L128)

顶点输入源（扩容 / 设备恢复后始终返回最新缓冲）

#### Returns

[`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`getSource`](../../gpgpu-buffer/classes/GpgpuBuffer.md#getsource)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-buffer.ts:192](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-buffer.ts#L192)

手动重建底层缓冲并整块回放后备数据（设备丢失恢复由 ResourceManager 统一驱动）

#### Returns

`void`

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`recreate`](../../gpgpu-buffer/classes/GpgpuBuffer.md#recreate)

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

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`reserve`](../../gpgpu-buffer/classes/GpgpuBuffer.md#reserve)

***

### setDispatchSize()

> **setDispatchSize**(`x`, `y?`, `z?`): `void`

Defined in: [src/gpgpu/gpgpu-indirect.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-indirect.ts#L43)

写入 dispatch 组数（x / y / z；第 4 个 u32 保留为 0）。

#### Parameters

##### x

`number`

X 轴工作组数

##### y?

`number` = `1`

Y 轴工作组数，默认 1

##### z?

`number` = `1`

Z 轴工作组数，默认 1

#### Returns

`void`

#### Throws

组数非 `>= 0` 的整数时抛出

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

#### Inherited from

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md).[`write`](../../gpgpu-buffer/classes/GpgpuBuffer.md#write)
