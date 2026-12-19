[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-sampler](../README.md) / AnimationChannelSampler

# Class: AnimationChannelSampler

Defined in: [src/animation/animation-sampler.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-sampler.ts#L57)

SoA 通道采样器。
只依赖 channel 的 times/values/切线与 components，不关心目标对象类型。

## Constructors

### Constructor

> **new AnimationChannelSampler**(): `AnimationChannelSampler`

#### Returns

`AnimationChannelSampler`

## Methods

### blend()

> `static` **blend**(`a`, `aOffset`, `b`, `bOffset`, `t`, `out`, `outOffset`, `components`, `quaternion`): `void`

Defined in: [src/animation/animation-sampler.ts:174](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-sampler.ts#L174)

将 a / b 按 t 混合到 out。
quaternion=true 时使用最短弧球面插值，否则逐分量线性。

#### Parameters

##### a

`Float32Array`

##### aOffset

`number`

##### b

`Float32Array`

##### bOffset

`number`

##### t

`number`

##### out

`Float32Array`

##### outOffset

`number`

##### components

`number`

##### quaternion

`boolean`

#### Returns

`void`

***

### normalizeQuaternion()

> `static` **normalizeQuaternion**(`buffer`, `offset`): `void`

Defined in: [src/animation/animation-sampler.ts:233](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-sampler.ts#L233)

#### Parameters

##### buffer

`Float32Array`

##### offset

`number`

#### Returns

`void`

***

### sample()

> `static` **sample**(`channel`, `time`, `out`, `offset?`): `void`

Defined in: [src/animation/animation-sampler.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-sampler.ts#L58)

#### Parameters

##### channel

[`AnimationChannel`](../../animation-channel/interfaces/AnimationChannel.md)

##### time

`number`

##### out

`Float32Array`

##### offset?

`number` = `0`

#### Returns

`void`
