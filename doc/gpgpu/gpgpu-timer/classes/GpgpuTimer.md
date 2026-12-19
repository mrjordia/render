[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-timer](../README.md) / GpgpuTimer

# Class: GpgpuTimer

Defined in: [src/gpgpu/gpgpu-timer.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L60)

GPGPU GPU 计时（`timestamp-query`）。

使用前提：`Engine.Create({ requiredFeatures: ['timestamp-query'] })`。

机制：
 - `attach(queue)` 向队列注入 `computeTiming`，`submit()` 在 `beginComputePass` 写入首尾时间戳，
   随后 `resolveQuerySet` + `copyBufferToBuffer` 到暂存；
 - `submit()` 完成后回调发起映射，换算为毫秒写入 `latestMs`；
 - 映射未完成时跳过本帧（背压），结果允许跳帧。

说明：计时覆盖"本帧整个 ComputePass"（所有 dispatch 之和），不区分单个作业。

## Constructors

### Constructor

> **new GpgpuTimer**(`config?`): `GpgpuTimer`

Defined in: [src/gpgpu/gpgpu-timer.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L72)

#### Parameters

##### config?

[`GpgpuTimerConfig`](../interfaces/GpgpuTimerConfig.md) = `{}`

#### Returns

`GpgpuTimer`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-timer.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L61)

## Accessors

### attached

#### Get Signature

> **get** **attached**(): `boolean`

Defined in: [src/gpgpu/gpgpu-timer.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L82)

##### Returns

`boolean`

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-timer.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L86)

##### Returns

`boolean`

***

### latestMs

#### Get Signature

> **get** **latestMs**(): `number` \| `null`

Defined in: [src/gpgpu/gpgpu-timer.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L78)

最近一次测量结果（毫秒；尚未测得为 null）

##### Returns

`number` \| `null`

***

### supported

#### Get Signature

> **get** **supported**(): `boolean`

Defined in: [src/gpgpu/gpgpu-timer.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L91)

当前设备是否支持 timestamp-query

##### Returns

`boolean`

## Methods

### attach()

> **attach**(`queue`): `void`

Defined in: [src/gpgpu/gpgpu-timer.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L96)

挂到视口队列（跨帧保持；无需每帧调用）

#### Parameters

##### queue

[`RenderCommandQueue`](../../../core/render/render-command-queue/classes/RenderCommandQueue.md)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-timer.ts:126](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L126)

#### Returns

`void`

***

### detach()

> **detach**(`queue`): `void`

Defined in: [src/gpgpu/gpgpu-timer.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L113)

#### Parameters

##### queue

[`RenderCommandQueue`](../../../core/render/render-command-queue/classes/RenderCommandQueue.md)

#### Returns

`void`

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-timer.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-timer.ts#L119)

设备恢复：重建查询集与缓冲，并保持原队列挂载

#### Returns

`void`
