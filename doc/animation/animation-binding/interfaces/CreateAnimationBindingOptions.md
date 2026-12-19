[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-binding](../README.md) / CreateAnimationBindingOptions

# Interface: CreateAnimationBindingOptions

Defined in: [src/animation/animation-binding.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L26)

创建动画绑定的选项（目标对象 / 属性 + 采样值描述）。

## Properties

### components

> **components**: `number`

Defined in: [src/animation/animation-binding.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L29)

***

### target

> **target**: [`AnimationTarget`](../../animation-target/interfaces/AnimationTarget.md)

Defined in: [src/animation/animation-binding.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L27)

***

### valueType

> **valueType**: [`ANIMATION_VALUE_TYPE`](../../animation-target/enumerations/ANIMATION_VALUE_TYPE.md)

Defined in: [src/animation/animation-binding.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L28)

## Methods

### get()?

> `optional` **get**(`out`): `void`

Defined in: [src/animation/animation-binding.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L31)

#### Parameters

##### out

`Float32Array`

#### Returns

`void`

***

### set()

> **set**(`values`, `components`): `void`

Defined in: [src/animation/animation-binding.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L30)

#### Parameters

##### values

`Float32Array`

##### components

`number`

#### Returns

`void`
