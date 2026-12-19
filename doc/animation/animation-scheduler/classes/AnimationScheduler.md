[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-scheduler](../README.md) / AnimationScheduler

# Class: AnimationScheduler

Defined in: [src/animation/animation-scheduler.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L14)

动画全局调度器。

职责：
- 全局时间缩放与暂停；
- 帧间隔上限，避免切后台回来一帧推进数秒；
- 按 Scene（scene.rootEntities 数组身份）去重，保证同一场景被多个 Viewport
  渲染时，动画每帧只推进一次。

注意：调度器只管理“时间与去重”，具体的状态推进、姿态求解仍由
AnimationSystem / AnimationComponent 完成。

## Properties

### maxDelta

> **maxDelta**: `number` = `0.1`

Defined in: [src/animation/animation-scheduler.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L26)

单帧最大推进时间（秒）；<=0 表示不限制

***

### paused

> **paused**: `boolean` = `false`

Defined in: [src/animation/animation-scheduler.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L30)

是否暂停所有动画推进

***

### timeScale

> **timeScale**: `number` = `1`

Defined in: [src/animation/animation-scheduler.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L28)

全局时间缩放，>=0

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `AnimationScheduler`

Defined in: [src/animation/animation-scheduler.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L18)

单例（懒创建）。

##### Returns

`AnimationScheduler`

## Methods

### getEffectiveDelta()

> **getEffectiveDelta**(`delta`): `number`

Defined in: [src/animation/animation-scheduler.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L79)

计算本帧实际使用的 delta。

#### Parameters

##### delta

`number`

原始帧间隔（秒）

#### Returns

`number`

生效的 delta

#### Remarks

非法值 / 负数返回 0；超过 `maxDelta` 时截断；最后乘以全局 `timeScale`。

***

### pause()

> **pause**(): `void`

Defined in: [src/animation/animation-scheduler.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L38)

暂停所有动画；已计算的姿态与调色板保留

#### Returns

`void`

***

### reset()

> **reset**(): `void`

Defined in: [src/animation/animation-scheduler.ts:110](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L110)

清除所有调度状态（恢复默认时间参数）

#### Returns

`void`

***

### resume()

> **resume**(): `void`

Defined in: [src/animation/animation-scheduler.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L43)

恢复动画推进

#### Returns

`void`

***

### setMaxDelta()

> **setMaxDelta**(`value`): `void`

Defined in: [src/animation/animation-scheduler.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L63)

设置单帧最大推进时间（`<= 0` 表示不限制）。

#### Parameters

##### value

`number`

最大 delta（秒；非法值忽略并告警）

#### Returns

`void`

***

### setTimeScale()

> **setTimeScale**(`value`): `void`

Defined in: [src/animation/animation-scheduler.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L51)

设置全局时间缩放。

#### Parameters

##### value

`number`

缩放系数（`>= 0`；非法值忽略并告警）

#### Returns

`void`

***

### shouldUpdateScene()

> **shouldUpdateScene**(`sceneRoots`, `frameId?`): `boolean`

Defined in: [src/animation/animation-scheduler.ts:99](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-scheduler.ts#L99)

判断指定 Scene 本帧是否应更新动画。

#### Parameters

##### sceneRoots

`object`

场景根实体数组（用作去重 key）

##### frameId?

`number`

引擎帧号（可选）

#### Returns

`boolean`

本帧应更新返回 `true`

#### Remarks

`frameId` 省略时始终返回 `true`（兼容外部直接调用 `system.update` 的场景）；
同一 `sceneRoots` 在同一帧内只返回一次 `true`。
