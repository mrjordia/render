[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-action](../README.md) / AnimationAction

# Class: AnimationAction

Defined in: [src/animation/animation-action.ts:31](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-action.ts#L31)

AnimationAction：一个独立的播放实例。

与 AnimationState 的区别：
- 拥有唯一 id，不再以 clip.name 作为注册键；
- 同一个 AnimationClip 可以创建多个 Action，分别放在不同层、权重、时间；
- 仍然复用 AnimationState 的时间推进、循环、事件与完成逻辑。

## Extends

- [`AnimationState`](../../animation-state/classes/AnimationState.md)

## Constructors

### Constructor

> **new AnimationAction**(`clip`, `layer?`, `config?`): `AnimationAction`

Defined in: [src/animation/animation-action.ts:35](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-action.ts#L35)

#### Parameters

##### clip

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

##### layer?

[`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

##### config?

[`AnimationActionConfig`](../interfaces/AnimationActionConfig.md) = `{}`

#### Returns

`AnimationAction`

#### Overrides

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`constructor`](../../animation-state/classes/AnimationState.md#constructor)

## Properties

### additive

> **additive**: `boolean`

Defined in: [src/animation/animation-state.ts:43](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L43)

是否以加法方式叠加（用于表情、微动作等）

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`additive`](../../animation-state/classes/AnimationState.md#additive)

***

### clip

> **clip**: [`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

Defined in: [src/animation/animation-state.ts:28](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L28)

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`clip`](../../animation-state/classes/AnimationState.md#clip)

***

### holdLastFrame

> **holdLastFrame**: `boolean` = `true`

Defined in: [src/animation/animation-state.ts:51](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L51)

ONCE 播放完成后是否保留最后一帧姿态。
true：停留末帧并继续参与混合（默认，兼容旧行为）；
false：由 AnimationComponent 在完成后移出活跃列表，姿态回落到其他层 / bind。

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`holdLastFrame`](../../animation-state/classes/AnimationState.md#holdlastframe)

***

### id

> `readonly` **id**: `string`

Defined in: [src/animation/animation-action.ts:32](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-action.ts#L32)

***

### isActive

> **isActive**: `boolean`

Defined in: [src/animation/animation-state.ts:41](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L41)

是否处于播放状态

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`isActive`](../../animation-state/classes/AnimationState.md#isactive)

***

### layer

> **layer**: [`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

Defined in: [src/animation/animation-state.ts:30](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L30)

所属动画层

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`layer`](../../animation-state/classes/AnimationState.md#layer)

***

### loopCount

> **loopCount**: `number`

Defined in: [src/animation/animation-state.ts:45](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L45)

已完成循环次数

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`loopCount`](../../animation-state/classes/AnimationState.md#loopcount)

***

### name

> `readonly` **name**: `string`

Defined in: [src/animation/animation-action.ts:33](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-action.ts#L33)

***

### onComplete

> **onComplete**: [`AnimationStateCallback`](../../animation-event/type-aliases/AnimationStateCallback.md) \| `null` = `null`

Defined in: [src/animation/animation-state.ts:54](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L54)

完成回调（ONCE 模式播放到端点时触发）

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`onComplete`](../../animation-state/classes/AnimationState.md#oncomplete)

***

### onKeyframeEvent

> **onKeyframeEvent**: [`AnimationKeyframeListener`](../../animation-event/type-aliases/AnimationKeyframeListener.md) \| `null` = `null`

Defined in: [src/animation/animation-state.ts:58](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L58)

关键帧事件回调

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`onKeyframeEvent`](../../animation-state/classes/AnimationState.md#onkeyframeevent)

***

### onLoop

> **onLoop**: [`AnimationStateCallback`](../../animation-event/type-aliases/AnimationStateCallback.md) \| `null` = `null`

Defined in: [src/animation/animation-state.ts:56](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L56)

循环回调（LOOP 每循环一次 / PINGPONG 每完成一趟时触发）

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`onLoop`](../../animation-state/classes/AnimationState.md#onloop)

***

### reverse

> **reverse**: `boolean`

Defined in: [src/animation/animation-state.ts:36](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L36)

是否倒放

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`reverse`](../../animation-state/classes/AnimationState.md#reverse)

***

### speed

> **speed**: `number`

Defined in: [src/animation/animation-state.ts:34](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L34)

播放速度倍率，可配合 reverse 使用

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`speed`](../../animation-state/classes/AnimationState.md#speed)

***

### time

> **time**: `number`

Defined in: [src/animation/animation-state.ts:32](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L32)

当前播放时间（折叠到 [0, duration]）

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`time`](../../animation-state/classes/AnimationState.md#time)

***

### weight

> **weight**: `number`

Defined in: [src/animation/animation-state.ts:38](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L38)

混合权重

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`weight`](../../animation-state/classes/AnimationState.md#weight)

***

### wrapMode

> **wrapMode**: [`ANIMATION_WRAP`](../../../constant/enumerations/ANIMATION_WRAP.md)

Defined in: [src/animation/animation-state.ts:39](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L39)

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`wrapMode`](../../animation-state/classes/AnimationState.md#wrapmode)

## Accessors

### completed

#### Get Signature

> **get** **completed**(): `boolean`

Defined in: [src/animation/animation-state.ts:82](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L82)

是否已完成（仅 ONCE 模式会完成）

##### Returns

`boolean`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`completed`](../../animation-state/classes/AnimationState.md#completed)

***

### effectiveSpeed

#### Get Signature

> **get** **effectiveSpeed**(): `number`

Defined in: [src/animation/animation-state.ts:87](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L87)

带方向的实际播放速度

##### Returns

`number`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`effectiveSpeed`](../../animation-state/classes/AnimationState.md#effectivespeed)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/animation/animation-state.ts:407](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L407)

释放回调与派发器

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`destroy`](../../animation-state/classes/AnimationState.md#destroy)

***

### pause()

> **pause**(): `void`

Defined in: [src/animation/animation-state.ts:134](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L134)

暂停，保留当前时间与姿态

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`pause`](../../animation-state/classes/AnimationState.md#pause)

***

### play()

> **play**(`reverse?`): `void`

Defined in: [src/animation/animation-state.ts:100](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L100)

开始/恢复播放

#### Parameters

##### reverse?

`boolean`

是否倒放，不传保持当前方向

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`play`](../../animation-state/classes/AnimationState.md#play)

***

### playForward()

> **playForward**(): `void`

Defined in: [src/animation/animation-state.ts:129](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L129)

正向播放

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`playForward`](../../animation-state/classes/AnimationState.md#playforward)

***

### playReverse()

> **playReverse**(): `void`

Defined in: [src/animation/animation-state.ts:124](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L124)

倒放

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`playReverse`](../../animation-state/classes/AnimationState.md#playreverse)

***

### setAdditive()

> **setAdditive**(`additive`): `void`

Defined in: [src/animation/animation-state.ts:175](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L175)

设置是否加法叠加

#### Parameters

##### additive

`boolean`

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`setAdditive`](../../animation-state/classes/AnimationState.md#setadditive)

***

### setEventDispatcher()

> **setEventDispatcher**(`dispatcher`): `void`

Defined in: [src/animation/animation-state.ts:92](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L92)

由 AnimationComponent 注入统一事件派发器

#### Parameters

##### dispatcher

[`AnimationStateEventDispatcher`](../../animation-event/type-aliases/AnimationStateEventDispatcher.md) \| `null`

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`setEventDispatcher`](../../animation-state/classes/AnimationState.md#seteventdispatcher)

***

### setHoldLastFrame()

> **setHoldLastFrame**(`hold`): `void`

Defined in: [src/animation/animation-state.ts:170](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L170)

设置 ONCE 完成后是否保留最后一帧

#### Parameters

##### hold

`boolean`

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`setHoldLastFrame`](../../animation-state/classes/AnimationState.md#setholdlastframe)

***

### setReverse()

> **setReverse**(`reverse`): `void`

Defined in: [src/animation/animation-state.ts:147](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L147)

设置是否倒放

#### Parameters

##### reverse

`boolean`

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`setReverse`](../../animation-state/classes/AnimationState.md#setreverse)

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: [src/animation/animation-state.ts:152](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L152)

设置播放速度倍率

#### Parameters

##### speed

`number`

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`setSpeed`](../../animation-state/classes/AnimationState.md#setspeed)

***

### setTime()

> **setTime**(`time`): `void`

Defined in: [src/animation/animation-state.ts:188](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L188)

跳转到指定时间（秒），会重置完成标记

#### Parameters

##### time

`number`

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`setTime`](../../animation-state/classes/AnimationState.md#settime)

***

### setWeight()

> **setWeight**(`weight`): `void`

Defined in: [src/animation/animation-state.ts:161](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L161)

设置混合权重

#### Parameters

##### weight

`number`

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`setWeight`](../../animation-state/classes/AnimationState.md#setweight)

***

### setWrapMode()

> **setWrapMode**(`mode`): `void`

Defined in: [src/animation/animation-state.ts:180](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L180)

设置循环模式

#### Parameters

##### mode

[`ANIMATION_WRAP`](../../../constant/enumerations/ANIMATION_WRAP.md)

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`setWrapMode`](../../animation-state/classes/AnimationState.md#setwrapmode)

***

### stop()

> **stop**(): `void`

Defined in: [src/animation/animation-state.ts:139](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L139)

停止并重置到起点

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`stop`](../../animation-state/classes/AnimationState.md#stop)

***

### updateTime()

> **updateTime**(`deltaTime`): `void`

Defined in: [src/animation/animation-state.ts:215](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-state.ts#L215)

更新播放时间

#### Parameters

##### deltaTime

`number`

帧间隔，秒

#### Returns

`void`

#### Inherited from

[`AnimationState`](../../animation-state/classes/AnimationState.md).[`updateTime`](../../animation-state/classes/AnimationState.md#updatetime)
