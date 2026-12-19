[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-state](../README.md) / AnimationState

# Class: AnimationState

Defined in: [src/animation/animation-state.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L27)

AnimationState：单个动画的运行时播放状态
管理播放时间、速度、方向、权重、循环模式与事件，对应一个AnimationClip实例

## Extended by

- [`AnimationAction`](../../animation-action/classes/AnimationAction.md)

## Constructors

### Constructor

> **new AnimationState**(`clip`, `layer?`): `AnimationState`

Defined in: [src/animation/animation-state.ts:65](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L65)

#### Parameters

##### clip

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

##### layer?

[`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

#### Returns

`AnimationState`

## Properties

### additive

> **additive**: `boolean`

Defined in: [src/animation/animation-state.ts:43](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L43)

是否以加法方式叠加（用于表情、微动作等）

***

### clip

> **clip**: [`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

Defined in: [src/animation/animation-state.ts:28](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L28)

***

### holdLastFrame

> **holdLastFrame**: `boolean` = `true`

Defined in: [src/animation/animation-state.ts:51](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L51)

ONCE 播放完成后是否保留最后一帧姿态。
true：停留末帧并继续参与混合（默认，兼容旧行为）；
false：由 AnimationComponent 在完成后移出活跃列表，姿态回落到其他层 / bind。

***

### isActive

> **isActive**: `boolean`

Defined in: [src/animation/animation-state.ts:41](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L41)

是否处于播放状态

***

### layer

> **layer**: [`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

Defined in: [src/animation/animation-state.ts:30](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L30)

所属动画层

***

### loopCount

> **loopCount**: `number`

Defined in: [src/animation/animation-state.ts:45](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L45)

已完成循环次数

***

### onComplete

> **onComplete**: [`AnimationStateCallback`](../../animation-event/type-aliases/AnimationStateCallback.md) \| `null` = `null`

Defined in: [src/animation/animation-state.ts:54](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L54)

完成回调（ONCE 模式播放到端点时触发）

***

### onKeyframeEvent

> **onKeyframeEvent**: [`AnimationKeyframeListener`](../../animation-event/type-aliases/AnimationKeyframeListener.md) \| `null` = `null`

Defined in: [src/animation/animation-state.ts:58](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L58)

关键帧事件回调

***

### onLoop

> **onLoop**: [`AnimationStateCallback`](../../animation-event/type-aliases/AnimationStateCallback.md) \| `null` = `null`

Defined in: [src/animation/animation-state.ts:56](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L56)

循环回调（LOOP 每循环一次 / PINGPONG 每完成一趟时触发）

***

### reverse

> **reverse**: `boolean`

Defined in: [src/animation/animation-state.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L36)

是否倒放

***

### speed

> **speed**: `number`

Defined in: [src/animation/animation-state.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L34)

播放速度倍率，可配合 reverse 使用

***

### time

> **time**: `number`

Defined in: [src/animation/animation-state.ts:32](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L32)

当前播放时间（折叠到 [0, duration]）

***

### weight

> **weight**: `number`

Defined in: [src/animation/animation-state.ts:38](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L38)

混合权重

***

### wrapMode

> **wrapMode**: [`ANIMATION_WRAP`](../../../constant/enumerations/ANIMATION_WRAP.md)

Defined in: [src/animation/animation-state.ts:39](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L39)

## Accessors

### completed

#### Get Signature

> **get** **completed**(): `boolean`

Defined in: [src/animation/animation-state.ts:82](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L82)

是否已完成（仅 ONCE 模式会完成）

##### Returns

`boolean`

***

### effectiveSpeed

#### Get Signature

> **get** **effectiveSpeed**(): `number`

Defined in: [src/animation/animation-state.ts:87](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L87)

带方向的实际播放速度

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/animation/animation-state.ts:407](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L407)

释放回调与派发器

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: [src/animation/animation-state.ts:134](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L134)

暂停，保留当前时间与姿态

#### Returns

`void`

***

### play()

> **play**(`reverse?`): `void`

Defined in: [src/animation/animation-state.ts:100](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L100)

开始/恢复播放

#### Parameters

##### reverse?

`boolean`

是否倒放，不传保持当前方向

#### Returns

`void`

***

### playForward()

> **playForward**(): `void`

Defined in: [src/animation/animation-state.ts:129](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L129)

正向播放

#### Returns

`void`

***

### playReverse()

> **playReverse**(): `void`

Defined in: [src/animation/animation-state.ts:124](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L124)

倒放

#### Returns

`void`

***

### setAdditive()

> **setAdditive**(`additive`): `void`

Defined in: [src/animation/animation-state.ts:175](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L175)

设置是否加法叠加

#### Parameters

##### additive

`boolean`

#### Returns

`void`

***

### setEventDispatcher()

> **setEventDispatcher**(`dispatcher`): `void`

Defined in: [src/animation/animation-state.ts:92](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L92)

由 AnimationComponent 注入统一事件派发器

#### Parameters

##### dispatcher

[`AnimationStateEventDispatcher`](../../animation-event/type-aliases/AnimationStateEventDispatcher.md) \| `null`

#### Returns

`void`

***

### setHoldLastFrame()

> **setHoldLastFrame**(`hold`): `void`

Defined in: [src/animation/animation-state.ts:170](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L170)

设置 ONCE 完成后是否保留最后一帧

#### Parameters

##### hold

`boolean`

#### Returns

`void`

***

### setReverse()

> **setReverse**(`reverse`): `void`

Defined in: [src/animation/animation-state.ts:147](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L147)

设置是否倒放

#### Parameters

##### reverse

`boolean`

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: [src/animation/animation-state.ts:152](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L152)

设置播放速度倍率

#### Parameters

##### speed

`number`

#### Returns

`void`

***

### setTime()

> **setTime**(`time`): `void`

Defined in: [src/animation/animation-state.ts:188](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L188)

跳转到指定时间（秒），会重置完成标记

#### Parameters

##### time

`number`

#### Returns

`void`

***

### setWeight()

> **setWeight**(`weight`): `void`

Defined in: [src/animation/animation-state.ts:161](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L161)

设置混合权重

#### Parameters

##### weight

`number`

#### Returns

`void`

***

### setWrapMode()

> **setWrapMode**(`mode`): `void`

Defined in: [src/animation/animation-state.ts:180](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L180)

设置循环模式

#### Parameters

##### mode

[`ANIMATION_WRAP`](../../../constant/enumerations/ANIMATION_WRAP.md)

#### Returns

`void`

***

### stop()

> **stop**(): `void`

Defined in: [src/animation/animation-state.ts:139](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L139)

停止并重置到起点

#### Returns

`void`

***

### updateTime()

> **updateTime**(`deltaTime`): `void`

Defined in: [src/animation/animation-state.ts:215](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-state.ts#L215)

更新播放时间

#### Parameters

##### deltaTime

`number`

帧间隔，秒

#### Returns

`void`
