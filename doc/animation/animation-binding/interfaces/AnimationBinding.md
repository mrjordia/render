[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-binding](../README.md) / AnimationBinding

# Interface: AnimationBinding

Defined in: [src/animation/animation-binding.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L13)

非骨骼目标的属性绑定。

- get 可选：用于把当前值作为权重不足 1 时的基姿态；
- set 接收已归一化的分量数组（长度 = components）。

## Properties

### components

> `readonly` **components**: `number`

Defined in: [src/animation/animation-binding.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L17)

***

### key

> `readonly` **key**: `string`

Defined in: [src/animation/animation-binding.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L14)

***

### target

> `readonly` **target**: [`AnimationTarget`](../../animation-target/interfaces/AnimationTarget.md)

Defined in: [src/animation/animation-binding.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L15)

***

### valueType

> `readonly` **valueType**: [`ANIMATION_VALUE_TYPE`](../../animation-target/enumerations/ANIMATION_VALUE_TYPE.md)

Defined in: [src/animation/animation-binding.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L16)

## Methods

### get()?

> `optional` **get**(`out`): `void`

Defined in: [src/animation/animation-binding.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L18)

#### Parameters

##### out

`Float32Array`

#### Returns

`void`

***

### set()

> **set**(`values`, `components`): `void`

Defined in: [src/animation/animation-binding.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-binding.ts#L19)

#### Parameters

##### values

`Float32Array`

##### components

`number`

#### Returns

`void`
