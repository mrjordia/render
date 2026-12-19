[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-sampler](../README.md) / InterpolatorRegistry

# Class: InterpolatorRegistry

Defined in: [src/animation/animation-sampler.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-sampler.ts#L23)

值类型注册表：
- 内置 Float / Vec / Quat / Color / Mat / FloatArray；
- 业务可注册自定义类型，只需提供分量数与是否四元数。

## Properties

### default

> `readonly` `static` **default**: `InterpolatorRegistry`

Defined in: [src/animation/animation-sampler.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-sampler.ts#L24)

## Methods

### get()

> **get**(`type`): [`AnimationValueDescriptor`](../interfaces/AnimationValueDescriptor.md)

Defined in: [src/animation/animation-sampler.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-sampler.ts#L44)

#### Parameters

##### type

[`ANIMATION_VALUE_TYPE`](../../animation-target/enumerations/ANIMATION_VALUE_TYPE.md)

#### Returns

[`AnimationValueDescriptor`](../interfaces/AnimationValueDescriptor.md)

***

### register()

> **register**(`type`, `descriptor`): `void`

Defined in: [src/animation/animation-sampler.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-sampler.ts#L37)

#### Parameters

##### type

[`ANIMATION_VALUE_TYPE`](../../animation-target/enumerations/ANIMATION_VALUE_TYPE.md)

##### descriptor

[`AnimationValueDescriptor`](../interfaces/AnimationValueDescriptor.md)

#### Returns

`void`
