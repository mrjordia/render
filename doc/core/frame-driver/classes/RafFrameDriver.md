[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/frame-driver](../README.md) / RafFrameDriver

# Class: RafFrameDriver

Defined in: [src/core/frame-driver.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L45)

基于 `requestAnimationFrame` 的默认帧驱动。

## Remarks

- 只持有帧回调，不持有 `Engine` 引用；
- `start()` / `stop()` 幂等，`stop()` 后不再触发回调；
- 回调抛错会记录日志并继续下一帧调度，避免一次异常永久停止渲染循环；
- 仅可在支持 `requestAnimationFrame` 的环境（浏览器 / Worker 的对应实现）中使用。

## Implements

- [`FrameDriver`](../interfaces/FrameDriver.md)

## Constructors

### Constructor

> **new RafFrameDriver**(): `RafFrameDriver`

#### Returns

`RafFrameDriver`

## Properties

### name

> `readonly` **name**: `"raf"` = `'raf'`

Defined in: [src/core/frame-driver.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L46)

驱动名称（用于调试 / 日志，可选）。

#### Implementation of

[`FrameDriver`](../interfaces/FrameDriver.md).[`name`](../interfaces/FrameDriver.md#name)

## Accessors

### running

#### Get Signature

> **get** **running**(): `boolean`

Defined in: [src/core/frame-driver.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L55)

当前是否处于调度中。

##### Returns

`boolean`

## Methods

### start()

> **start**(`onFrame`): `void`

Defined in: [src/core/frame-driver.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L59)

开始调度。

#### Parameters

##### onFrame

(`timeMs`) => `void`

帧回调，参数为毫秒时间戳

#### Returns

`void`

#### Remarks

每次帧到达时调用 `onFrame(timeMs)`；实现方负责在 `stop()` 后停止回调。
重复调用应为幂等（已运行时忽略）。

#### Implementation of

[`FrameDriver`](../interfaces/FrameDriver.md).[`start`](../interfaces/FrameDriver.md#start)

***

### stop()

> **stop**(): `void`

Defined in: [src/core/frame-driver.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L80)

停止调度。

#### Returns

`void`

#### Remarks

幂等；调用后不应再触发 `onFrame`。

#### Implementation of

[`FrameDriver`](../interfaces/FrameDriver.md).[`stop`](../interfaces/FrameDriver.md#stop)
