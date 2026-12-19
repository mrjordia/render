[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [util/frame-dedupe](../README.md) / FrameDedupe

# Class: FrameDedupe

Defined in: [src/util/frame-dedupe.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/frame-dedupe.ts#L11)

按对象身份 + 帧号去重的通用工具。

## Remarks

用于"同一对象每帧最多执行一次"的场景（如共享 `Scene` 的模拟、重资源同步等）。
键使用 `WeakMap` 保存，对象回收后状态自动释放。

判定语义与引擎内系统使用的帧号去重一致：帧号相等即视为本帧已执行。

## Constructors

### Constructor

> **new FrameDedupe**(): `FrameDedupe`

#### Returns

`FrameDedupe`

## Methods

### clear()

> **clear**(): `void`

Defined in: [src/util/frame-dedupe.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/frame-dedupe.ts#L35)

清除全部去重状态。

#### Returns

`void`

***

### forget()

> **forget**(`key`): `void`

Defined in: [src/util/frame-dedupe.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/frame-dedupe.ts#L30)

清除单个键的去重状态。

#### Parameters

##### key

`object`

去重键

#### Returns

`void`

***

### shouldRun()

> **shouldRun**(`key`, `frameId`): `boolean`

Defined in: [src/util/frame-dedupe.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/frame-dedupe.ts#L20)

判断并登记：同一 `key` 在 `frameId` 内首次调用返回 `true`。

#### Parameters

##### key

`object`

去重键（对象身份）

##### frameId

`number`

引擎帧号

#### Returns

`boolean`

本帧首次调用返回 `true`，否则返回 `false`
