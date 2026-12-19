[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-runner](../README.md) / GpgpuRunner

# Class: GpgpuRunner

Defined in: [src/gpgpu/gpgpu-runner.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L36)

GPGPU 作业运行器。

职责：
 - 持有 `GpgpuJob` 列表，按 `order` + 添加顺序每帧入队；
 - 驱动回读队列（`enqueue` 末尾调用 `readback.enqueue`）；
 - 提供每帧 `onUpdate` 钩子（打包 uniform、调整 dispatch 规模）。

与引擎的接入方式：
 - 场景内：挂到 `GpgpuComputeComponent`，由 `GpgpuSystem` 更新、`GpgpuPass` 入队；
 - 场景外：`GpgpuPass.addRunner(runner)` 或自行在帧内调用 `runner.enqueue(queue)`。

## Constructors

### Constructor

> **new GpgpuRunner**(`config?`): `GpgpuRunner`

Defined in: [src/gpgpu/gpgpu-runner.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L47)

#### Parameters

##### config?

[`GpgpuRunnerConfig`](../interfaces/GpgpuRunnerConfig.md) = `{}`

#### Returns

`GpgpuRunner`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-runner.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L37)

***

### readback

> `readonly` **readback**: [`GpgpuReadback`](../../gpgpu-readback/classes/GpgpuReadback.md)

Defined in: [src/gpgpu/gpgpu-runner.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L38)

## Accessors

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-runner.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L62)

##### Returns

`boolean`

***

### frameId

#### Get Signature

> **get** **frameId**(): `number`

Defined in: [src/gpgpu/gpgpu-runner.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L67)

最近一次 `update` 的帧号（回读结果会带上该帧号）

##### Returns

`number`

***

### jobs

#### Get Signature

> **get** **jobs**(): readonly [`GpgpuJob`](../../gpgpu-job/classes/GpgpuJob.md)[]

Defined in: [src/gpgpu/gpgpu-runner.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L58)

##### Returns

readonly [`GpgpuJob`](../../gpgpu-job/classes/GpgpuJob.md)[]

## Methods

### addJob()

> **addJob**(`config`): [`GpgpuJob`](../../gpgpu-job/classes/GpgpuJob.md)

Defined in: [src/gpgpu/gpgpu-runner.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L72)

添加作业（同 `order` 时按添加顺序执行）

#### Parameters

##### config

[`GpgpuJobConfig`](../../gpgpu-job/interfaces/GpgpuJobConfig.md)

#### Returns

[`GpgpuJob`](../../gpgpu-job/classes/GpgpuJob.md)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-runner.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L111)

#### Returns

`void`

***

### enqueue()

> **enqueue**(`queue`): `number`

Defined in: [src/gpgpu/gpgpu-runner.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L98)

把全部作业与回读请求转成命令。

#### Parameters

##### queue

[`RenderCommandQueue`](../../../core/render/render-command-queue/classes/RenderCommandQueue.md)

#### Returns

`number`

本次入队的作业数

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-runner.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L120)

设备恢复：重建回读暂存池（作业绑定由使用方通过 `setBindings` 刷新）

#### Returns

`void`

***

### removeJob()

> **removeJob**(`job`): `void`

Defined in: [src/gpgpu/gpgpu-runner.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L79)

#### Parameters

##### job

[`GpgpuJob`](../../gpgpu-job/classes/GpgpuJob.md)

#### Returns

`void`

***

### update()

> **update**(`delta`, `frameId?`): `void`

Defined in: [src/gpgpu/gpgpu-runner.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L87)

每帧更新（由 GpgpuSystem / 组件调用）

#### Parameters

##### delta

`number`

##### frameId?

`number` = `0`

#### Returns

`void`
