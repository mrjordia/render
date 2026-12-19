[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-event](../README.md) / AnimationEvent

# Interface: AnimationEvent

Defined in: [src/animation/animation-event.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-event.ts#L9)

动画事件，由 AnimationComponent 统一派发
通过 addEventListener 可监听开始、完成、循环、关键帧事件

## Properties

### clipName

> **clipName**: `string`

Defined in: [src/animation/animation-event.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-event.ts#L14)

所属剪辑名称

***

### keyframeEvent

> **keyframeEvent**: [`AnimationKeyframeEvent`](../../animation-clip/interfaces/AnimationKeyframeEvent.md) \| `null`

Defined in: [src/animation/animation-event.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-event.ts#L20)

关键帧事件数据，仅 type 为 KEYFRAME 时存在

***

### loopCount

> **loopCount**: `number`

Defined in: [src/animation/animation-event.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-event.ts#L18)

已完成的循环次数

***

### state

> **state**: [`AnimationState`](../../animation-state/classes/AnimationState.md)

Defined in: [src/animation/animation-event.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-event.ts#L12)

触发事件的动画状态

***

### time

> **time**: `number`

Defined in: [src/animation/animation-event.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-event.ts#L16)

当前播放时间（秒）

***

### type

> **type**: [`ANIMATION_EVENT_TYPE`](../../../constant/enumerations/ANIMATION_EVENT_TYPE.md)

Defined in: [src/animation/animation-event.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-event.ts#L10)
