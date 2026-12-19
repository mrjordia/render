[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/frame-driver](../README.md) / FrameDriver

# Interface: FrameDriver

Defined in: [src/core/frame-driver.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L14)

帧调度驱动抽象。

## Remarks

引擎把「何时推进下一帧」与「一帧内做什么」分离：
- `FrameDriver` 只负责调度调用时机，不关心渲染管线；
- `Engine.tick()` 负责单帧内的全部工作。

默认使用 [RafFrameDriver](../classes/RafFrameDriver.md)（`requestAnimationFrame`），
需要 WebXR、编辑器单步、Worker 或确定性测试时可注入自定义实现。
驱动回调参数 `timeMs` 为毫秒时间戳（与 `DOMHighResTimeStamp` 同口径）。

## Properties

### name?

> `readonly` `optional` **name?**: `string`

Defined in: [src/core/frame-driver.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L16)

驱动名称（用于调试 / 日志，可选）。

## Methods

### start()

> **start**(`onFrame`): `void`

Defined in: [src/core/frame-driver.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L25)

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

***

### stop()

> **stop**(): `void`

Defined in: [src/core/frame-driver.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-driver.ts#L32)

停止调度。

#### Returns

`void`

#### Remarks

幂等；调用后不应再触发 `onFrame`。
