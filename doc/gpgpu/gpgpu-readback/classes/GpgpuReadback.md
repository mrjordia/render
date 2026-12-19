[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-readback](../README.md) / GpgpuReadback

# Class: GpgpuReadback

Defined in: [src/gpgpu/gpgpu-readback.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L101)

GPGPU 回读队列（GPU → CPU）。

使用方式：
 ```ts
 const result = runner.readback.request(positions, { key: 'positions', size: 64 });
 // runner.enqueue(queue) 时入队 copy + 注册 postSubmit 回调
 // 后续帧读取：
 const latest = runner.readback.latest('positions');
 ```

设计要点：
 - **不阻塞主循环**：`request()` 只登记；`enqueue()` 编码 `copyBufferToBuffer`；
   `submit()` 之后通过 `postSubmitHooks` 发起映射；
 - **背压**：在飞请求数受 `maxInFlight` 限制，超出的请求留到后续帧；
 - **暂存池**：按字节数分桶复用 `MAP_READ | COPY_DST` 缓冲，映射完成后归还；
 - **可注入映射**：默认 `mapAsync`，单测可传同步 mapper。

限制：数据至少延迟 1 帧（`mapAsync` 在提交后异步完成）；设备丢失时在飞请求全部失败。

## Constructors

### Constructor

> **new GpgpuReadback**(`config?`): `GpgpuReadback`

Defined in: [src/gpgpu/gpgpu-readback.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L113)

#### Parameters

##### config?

[`GpgpuReadbackConfig`](../interfaces/GpgpuReadbackConfig.md) = `{}`

#### Returns

`GpgpuReadback`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-readback.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L102)

## Accessors

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-readback.ts:133](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L133)

##### Returns

`boolean`

***

### inFlightCount

#### Get Signature

> **get** **inFlightCount**(): `number`

Defined in: [src/gpgpu/gpgpu-readback.ts:125](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L125)

已提交、等待映射完成的请求数

##### Returns

`number`

***

### maxInFlight

#### Get Signature

> **get** **maxInFlight**(): `number`

Defined in: [src/gpgpu/gpgpu-readback.ts:129](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L129)

##### Returns

`number`

***

### pendingCount

#### Get Signature

> **get** **pendingCount**(): `number`

Defined in: [src/gpgpu/gpgpu-readback.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L120)

尚未完成的请求数（含等待在飞名额的）

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-readback.ts:238](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L238)

#### Returns

`void`

***

### enqueue()

> **enqueue**(`queue`): `number`

Defined in: [src/gpgpu/gpgpu-readback.ts:199](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L199)

把待处理请求转成命令：编码 copy 并注册提交后映射。
超过在飞上限的请求保留到后续帧。

#### Parameters

##### queue

[`RenderCommandQueue`](../../../core/render/render-command-queue/classes/RenderCommandQueue.md)

#### Returns

`number`

本次入队的请求数

***

### latest()

> **latest**(`key`): `ArrayBuffer` \| `null`

Defined in: [src/gpgpu/gpgpu-readback.ts:173](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L173)

最近一次已完成的回读结果（可为 null）

#### Parameters

##### key

`string`

#### Returns

`ArrayBuffer` \| `null`

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-readback.ts:181](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L181)

设备恢复：丢弃暂存池（底层资源由 `ResourceManager` 重建）。
在飞请求保持原状，映射失败会按错误拒绝。

#### Returns

`void`

***

### request()

> **request**(`source`, `options?`): `Promise`\<[`GpgpuReadbackResult`](../interfaces/GpgpuReadbackResult.md)\>

Defined in: [src/gpgpu/gpgpu-readback.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L141)

登记一次回读请求。
返回的 Promise 在映射完成后 resolve；`latest(key)` 可同步取最近结果。

#### Parameters

##### source

[`GpgpuBuffer`](../../gpgpu-buffer/classes/GpgpuBuffer.md)

##### options?

[`GpgpuReadbackOptions`](../interfaces/GpgpuReadbackOptions.md) = `{}`

#### Returns

`Promise`\<[`GpgpuReadbackResult`](../interfaces/GpgpuReadbackResult.md)\>

***

### setFrameId()

> **setFrameId**(`frameId`): `void`

Defined in: [src/gpgpu/gpgpu-readback.ts:190](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-readback.ts#L190)

由 Runner/系统每帧设置，用于给结果打帧号

#### Parameters

##### frameId

`number`

#### Returns

`void`
