[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-scheduler](../README.md) / AssetSchedulerImpl

# Class: AssetSchedulerImpl

Defined in: [src/asset/core/asset-scheduler.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L24)

并发调度器实现。

注意：调度的是“任务本身”，不负责取消正在运行的任务；
运行中的任务需要通过传入的 signal 自行中断网络/解析。

## Implements

- [`AssetScheduler`](../../../asset-loader/interfaces/AssetScheduler.md)

## Constructors

### Constructor

> **new AssetSchedulerImpl**(`config?`): `AssetSchedulerImpl`

Defined in: [src/asset/core/asset-scheduler.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L31)

#### Parameters

##### config?

[`AssetSchedulerConfig`](../interfaces/AssetSchedulerConfig.md) = `{}`

#### Returns

`AssetSchedulerImpl`

## Accessors

### maxConcurrent

#### Get Signature

> **get** **maxConcurrent**(): `number`

Defined in: [src/asset/core/asset-scheduler.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L35)

##### Returns

`number`

***

### pending

#### Get Signature

> **get** **pending**(): `number`

Defined in: [src/asset/core/asset-scheduler.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L37)

##### Returns

`number`

***

### running

#### Get Signature

> **get** **running**(): `number`

Defined in: [src/asset/core/asset-scheduler.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L36)

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/core/asset-scheduler.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L85)

#### Returns

`void`

***

### onIdle()

> **onIdle**(): `Promise`\<`void`\>

Defined in: [src/asset/core/asset-scheduler.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L78)

等待当前队列与运行中的任务全部结束。

#### Returns

`Promise`\<`void`\>

***

### schedule()

> **schedule**\<`T`\>(`task`, `signal?`): `Promise`\<`T`\>

Defined in: [src/asset/core/asset-scheduler.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L44)

#### Type Parameters

##### T

`T`

#### Parameters

##### task

() => `Promise`\<`T`\>

##### signal?

`AbortSignal`

#### Returns

`Promise`\<`T`\>

#### Implementation of

[`AssetScheduler`](../../../asset-loader/interfaces/AssetScheduler.md).[`schedule`](../../../asset-loader/interfaces/AssetScheduler.md#schedule)

***

### setMaxConcurrent()

> **setMaxConcurrent**(`value`): `void`

Defined in: [src/asset/core/asset-scheduler.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scheduler.ts#L39)

#### Parameters

##### value

`number`

#### Returns

`void`
