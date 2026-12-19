[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-channel](../README.md) / AnimationChannel

# Interface: AnimationChannel

Defined in: [src/animation/animation-channel.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L13)

SoA 动画通道：目标 + 值类型 + 时间/数值/切线。
values 按 keyframe 连续排列：values[keyIndex * components + component]。
CUBIC_SPLINE 时 inTangents / outTangents 使用相同的 keyframe 布局。

## Properties

### components

> **components**: `number`

Defined in: [src/animation/animation-channel.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L16)

***

### duration

> **duration**: `number`

Defined in: [src/animation/animation-channel.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L25)

最后一个关键帧时间（秒）

***

### inTangents

> **inTangents**: `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/animation/animation-channel.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L21)

每个关键帧的入切线，长度 = times.length * components

***

### interpolation

> **interpolation**: [`ANIMATION_INTERPOLATE`](../../../constant/enumerations/ANIMATION_INTERPOLATE.md)

Defined in: [src/animation/animation-channel.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L17)

***

### outTangents

> **outTangents**: `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/animation/animation-channel.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L23)

每个关键帧的出切线，长度 = times.length * components

***

### target

> **target**: [`AnimationTarget`](../../animation-target/interfaces/AnimationTarget.md)

Defined in: [src/animation/animation-channel.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L14)

***

### times

> **times**: `Float32Array`

Defined in: [src/animation/animation-channel.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L18)

***

### values

> **values**: `Float32Array`

Defined in: [src/animation/animation-channel.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L19)

***

### valueType

> **valueType**: [`ANIMATION_VALUE_TYPE`](../../animation-target/enumerations/ANIMATION_VALUE_TYPE.md)

Defined in: [src/animation/animation-channel.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L15)
