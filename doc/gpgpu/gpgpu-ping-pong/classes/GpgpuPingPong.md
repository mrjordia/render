[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-ping-pong](../README.md) / GpgpuPingPong

# Class: GpgpuPingPong

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L25)

双缓冲（Ping-Pong）。

存在理由：同一 dispatch 内，同一缓冲不能既按 `read` 又按 `read_write` 绑定；
迭代求解（Jacobi 压力、波动方程、FFT 蝶形）必须"A 读 B 写"，随后交换。

使用约定：
 ```ts
 const solver = new GpgpuPingPong({ stride: 4, capacity: cells });
 // 每次迭代：bindings 用 solver.read（只读）+ solver.write（读写）
 // dispatch 提交后：solver.swap();
 ```
`swap()` 之后，`read` 指向刚写入的结果，下一次迭代自然形成交替。

## Constructors

### Constructor

> **new GpgpuPingPong**(`config`): `GpgpuPingPong`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L35)

#### Parameters

##### config

[`GpgpuPingPongConfig`](../type-aliases/GpgpuPingPongConfig.md)

配置（stride / capacity / usage 等；不含初始 data）

#### Returns

`GpgpuPingPong`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L27)

名称（用于两侧缓冲命名 `<name>-a` / `<name>-b`）。

## Accessors

### buffers

#### Get Signature

> **get** **buffers**(): readonly \[[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md), [`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)\]

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L55)

缓冲区对（下标 0/1，便于按需指定 binding）

##### Returns

readonly \[[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md), [`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)\]

***

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L65)

单侧容量（元素数）。

##### Returns

`number`

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L75)

是否已销毁。

##### Returns

`boolean`

***

### frontIndex

#### Get Signature

> **get** **frontIndex**(): `number`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L60)

当前读取侧下标（0 或 1）

##### Returns

`number`

***

### read

#### Get Signature

> **get** **read**(): [`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L45)

当前读取侧（上一次迭代的结果）

##### Returns

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)

***

### stride

#### Get Signature

> **get** **stride**(): `number`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L70)

单元素字节长度。

##### Returns

`number`

***

### write

#### Get Signature

> **get** **write**(): [`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L50)

当前写入侧（本次迭代的输出目标）

##### Returns

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L102)

销毁两侧缓冲。

#### Returns

`void`

***

### getSource()

> **getSource**(): [`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:97](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L97)

顶点输入源：取读取侧（便于把求解结果直接作为实例数据绘制）

#### Returns

[`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L91)

两侧同步重建（设备恢复演练）

#### Returns

`void`

***

### reserve()

> **reserve**(`minCapacity`): `void`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L85)

两侧同步扩容

#### Parameters

##### minCapacity

`number`

#### Returns

`void`

***

### swap()

> **swap**(): `void`

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L80)

交换读写两侧（一次 dispatch 提交后调用）

#### Returns

`void`
