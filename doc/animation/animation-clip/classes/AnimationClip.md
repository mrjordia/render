[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-clip](../README.md) / AnimationClip

# Class: AnimationClip

Defined in: [src/animation/animation-clip.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L28)

AnimationClip：一组通用动画通道 + 关键帧事件。

骨骼通道在 addChannel 时编译为 O(1) 索引表；
非骨骼通道保存在 nonBoneChannels，由 PropertyBinding 驱动。

## Constructors

### Constructor

> **new AnimationClip**(`name`, `wrapMode`): `AnimationClip`

Defined in: [src/animation/animation-clip.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L42)

#### Parameters

##### name

`string`

##### wrapMode

[`ANIMATION_WRAP`](../../../constant/enumerations/ANIMATION_WRAP.md)

#### Returns

`AnimationClip`

## Properties

### channels

> `readonly` **channels**: [`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md)[] = `[]`

Defined in: [src/animation/animation-clip.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L32)

***

### duration

> **duration**: `number`

Defined in: [src/animation/animation-clip.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L30)

***

### events

> **events**: [`AnimationKeyframeEvent`](../interfaces/AnimationKeyframeEvent.md)[] = `[]`

Defined in: [src/animation/animation-clip.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L36)

***

### hasBoneChannels

> **hasBoneChannels**: `boolean` = `false`

Defined in: [src/animation/animation-clip.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L35)

是否包含骨骼 TRS 通道（决定是否需要骨架求解）

***

### name

> **name**: `string`

Defined in: [src/animation/animation-clip.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L29)

***

### nonBoneChannels

> `readonly` **nonBoneChannels**: [`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md)[] = `[]`

Defined in: [src/animation/animation-clip.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L33)

***

### wrapMode

> **wrapMode**: [`ANIMATION_WRAP`](../../../constant/enumerations/ANIMATION_WRAP.md)

Defined in: [src/animation/animation-clip.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L31)

## Methods

### addChannel()

> **addChannel**(`channel`): `boolean`

Defined in: [src/animation/animation-clip.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L51)

添加通道；目标重复时拒绝并返回 false。

#### Parameters

##### channel

[`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md)

#### Returns

`boolean`

***

### addEvent()

#### Call Signature

> **addEvent**(`event`): `this`

Defined in: [src/animation/animation-clip.ts:108](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L108)

##### Parameters

###### event

[`AnimationKeyframeEvent`](../interfaces/AnimationKeyframeEvent.md)

##### Returns

`this`

#### Call Signature

> **addEvent**(`name`, `time`, `data?`): `this`

Defined in: [src/animation/animation-clip.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L109)

##### Parameters

###### name

`string`

###### time

`number`

###### data?

`unknown`

##### Returns

`this`

***

### clearEvents()

> **clearEvents**(): `this`

Defined in: [src/animation/animation-clip.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L141)

#### Returns

`this`

***

### getBoneChannel()

> **getBoneChannel**(`boneIndex`, `trackType`): [`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md) \| `null`

Defined in: [src/animation/animation-clip.ts:89](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L89)

O(1) 获取骨骼 TRS 通道

#### Parameters

##### boneIndex

`number`

##### trackType

[`ANIMATION_TRACK_TYPE`](../../../constant/enumerations/ANIMATION_TRACK_TYPE.md)

#### Returns

[`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md) \| `null`

***

### getChannel()

> **getChannel**(`target`): [`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md) \| `null`

Defined in: [src/animation/animation-clip.ts:97](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L97)

按 target 获取通道

#### Parameters

##### target

[`AnimationTarget`](../../animation-target/interfaces/AnimationTarget.md)

#### Returns

[`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md) \| `null`

***

### getChannelsByKindAndKey()

> **getChannelsByKindAndKey**(`kind`, `key`): [`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md)[]

Defined in: [src/animation/animation-clip.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L102)

获取某个 target 的通道列表（同一 target 的 index 不同）

#### Parameters

##### kind

[`ANIMATION_TARGET_KIND`](../../animation-target/enumerations/ANIMATION_TARGET_KIND.md)

##### key

`string` \| `number`

#### Returns

[`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md)[]

***

### getEventsByName()

> **getEventsByName**(`name`): [`AnimationKeyframeEvent`](../interfaces/AnimationKeyframeEvent.md)[]

Defined in: [src/animation/animation-clip.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L137)

#### Parameters

##### name

`string`

#### Returns

[`AnimationKeyframeEvent`](../interfaces/AnimationKeyframeEvent.md)[]

***

### removeEvent()

> **removeEvent**(`name`): `this`

Defined in: [src/animation/animation-clip.ts:130](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip.ts#L130)

#### Parameters

##### name

`string`

#### Returns

`this`
