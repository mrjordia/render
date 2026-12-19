[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-transition](../README.md) / AnimationTransition

# Class: AnimationTransition

Defined in: [src/animation/animation-transition.ts:53](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L53)

AnimationTransition：两个播放实例之间的过渡。

- weight：传统方式，按时间互相调整 from / to 权重；
- snapshot：过渡开始时冻结当前最终姿态，目标立即取得完整权重，
  再从快照混合到目标姿态，适合从叠加层/IK/程序动画结果淡入。

## Constructors

### Constructor

> **new AnimationTransition**(`from`, `to`, `duration`, `options?`): `AnimationTransition`

Defined in: [src/animation/animation-transition.ts:85](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L85)

#### Parameters

##### from

[`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

##### to

[`AnimationState`](../../animation-state/classes/AnimationState.md)

##### duration

`number`

##### options?

[`CrossFadeOptions`](../interfaces/CrossFadeOptions.md) = `{}`

#### Returns

`AnimationTransition`

## Properties

### blend

> **blend**: `number` = `0`

Defined in: [src/animation/animation-transition.ts:73](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L73)

snapshot 模式进度：0 = 快照，1 = 当前目标姿态

***

### duration

> `readonly` **duration**: `number`

Defined in: [src/animation/animation-transition.ts:56](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L56)

***

### elapsed

> **elapsed**: `number` = `0`

Defined in: [src/animation/animation-transition.ts:67](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L67)

已过渡时间（秒）

***

### fadeMode

> `readonly` **fadeMode**: [`TransitionFadeMode`](../type-aliases/TransitionFadeMode.md)

Defined in: [src/animation/animation-transition.ts:61](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L61)

***

### from

> `readonly` **from**: [`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

Defined in: [src/animation/animation-transition.ts:54](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L54)

***

### fromWeight

> `readonly` **fromWeight**: `number`

Defined in: [src/animation/animation-transition.ts:57](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L57)

***

### interrupt

> `readonly` **interrupt**: [`TransitionInterruptMode`](../type-aliases/TransitionInterruptMode.md)

Defined in: [src/animation/animation-transition.ts:64](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L64)

***

### isCanceled

> **isCanceled**: `boolean` = `false`

Defined in: [src/animation/animation-transition.ts:71](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L71)

是否被取消

***

### isFinished

> **isFinished**: `boolean` = `false`

Defined in: [src/animation/animation-transition.ts:69](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L69)

是否已完成或已取消

***

### onComplete

> `readonly` **onComplete**: (() => `void`) \| `null`

Defined in: [src/animation/animation-transition.ts:60](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L60)

***

### propertySnapshot

> **propertySnapshot**: `Map`\<`string`, `Float32Array`\<`ArrayBufferLike`\>\> \| `null` = `null`

Defined in: [src/animation/animation-transition.ts:78](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L78)

snapshot 模式下的冻结属性值（targetKey -> 分量数组）

***

### snapshot

> **snapshot**: [`AnimationPoseSnapshot`](../../animation-pose-snapshot/classes/AnimationPoseSnapshot.md) \| `null` = `null`

Defined in: [src/animation/animation-transition.ts:76](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L76)

snapshot 模式下的冻结骨骼姿态

***

### snapshotPending

> **snapshotPending**: `boolean`

Defined in: [src/animation/animation-transition.ts:80](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L80)

是否还等待 AnimationSystem 捕获快照

***

### stopFromOnComplete

> `readonly` **stopFromOnComplete**: `boolean`

Defined in: [src/animation/animation-transition.ts:59](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L59)

***

### syncMarker

> `readonly` **syncMarker**: `number` \| `null`

Defined in: [src/animation/animation-transition.ts:63](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L63)

***

### syncMode

> `readonly` **syncMode**: [`TransitionSyncMode`](../type-aliases/TransitionSyncMode.md)

Defined in: [src/animation/animation-transition.ts:62](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L62)

***

### to

> `readonly` **to**: [`AnimationState`](../../animation-state/classes/AnimationState.md)

Defined in: [src/animation/animation-transition.ts:55](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L55)

***

### toWeight

> `readonly` **toWeight**: `number`

Defined in: [src/animation/animation-transition.ts:58](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L58)

## Accessors

### isSnapshot

#### Get Signature

> **get** **isSnapshot**(): `boolean`

Defined in: [src/animation/animation-transition.ts:112](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L112)

是否为 snapshot 淡入

##### Returns

`boolean`

## Methods

### applySnapshot()

> **applySnapshot**(`positions`, `rotations`, `scales`, `boneCount`, `quaternionBlend?`): `void`

Defined in: [src/animation/animation-transition.ts:176](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L176)

将快照按 blend 混合到当前姿态

#### Parameters

##### positions

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

##### rotations

readonly [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)[]

##### scales

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

##### boneCount

`number`

##### quaternionBlend?

`"slerp"` \| `"nlerp"` = `'slerp'`

#### Returns

`void`

***

### cancel()

> **cancel**(): `void`

Defined in: [src/animation/animation-transition.ts:195](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L195)

取消过渡，保留当前权重且不触发完成回调

#### Returns

`void`

***

### captureSnapshot()

> **captureSnapshot**(`positions`, `rotations`, `scales`, `boneCount`): `void`

Defined in: [src/animation/animation-transition.ts:153](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L153)

由 AnimationSystem 在计算姿态前捕获当前最终姿态

#### Parameters

##### positions

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

##### rotations

readonly [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)[]

##### scales

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

##### boneCount

`number`

#### Returns

`void`

***

### update()

> **update**(`delta`): `boolean`

Defined in: [src/animation/animation-transition.ts:121](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-transition.ts#L121)

更新过渡进度。
weight 模式会修改 from/to 权重；snapshot 模式只推进 blend。

#### Parameters

##### delta

`number`

#### Returns

`boolean`

是否已完成
