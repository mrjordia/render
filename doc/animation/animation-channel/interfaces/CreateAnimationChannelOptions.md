[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-channel](../README.md) / CreateAnimationChannelOptions

# Interface: CreateAnimationChannelOptions

Defined in: [src/animation/animation-channel.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L32)

创建动画通道的选项。

## Properties

### components?

> `optional` **components?**: `number`

Defined in: [src/animation/animation-channel.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L39)

FLOAT_ARRAY 必填；其它类型默认使用值类型分量数

***

### inTangents?

> `optional` **inTangents?**: `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/animation/animation-channel.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L40)

***

### interpolation

> **interpolation**: [`ANIMATION_INTERPOLATE`](../../../constant/enumerations/ANIMATION_INTERPOLATE.md)

Defined in: [src/animation/animation-channel.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L35)

***

### outTangents?

> `optional` **outTangents?**: `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/animation/animation-channel.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L41)

***

### target

> **target**: [`AnimationTarget`](../../animation-target/interfaces/AnimationTarget.md)

Defined in: [src/animation/animation-channel.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L33)

***

### times

> **times**: `Float32Array`

Defined in: [src/animation/animation-channel.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L36)

***

### values

> **values**: `Float32Array`

Defined in: [src/animation/animation-channel.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L37)

***

### valueType

> **valueType**: [`ANIMATION_VALUE_TYPE`](../../animation-target/enumerations/ANIMATION_VALUE_TYPE.md)

Defined in: [src/animation/animation-channel.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-channel.ts#L34)
