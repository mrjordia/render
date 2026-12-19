[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-ik](../README.md) / RotationConstraint

# Class: RotationConstraint

Defined in: [src/animation/animation-ik.ts:514](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L514)

将骨骼世界旋转约束到目标旋转

## Implements

- [`AnimationConstraint`](../interfaces/AnimationConstraint.md)

## Constructors

### Constructor

> **new RotationConstraint**(`config`): `RotationConstraint`

Defined in: [src/animation/animation-ik.ts:521](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L521)

#### Parameters

##### config

[`RotationConstraintConfig`](../interfaces/RotationConstraintConfig.md)

#### Returns

`RotationConstraint`

## Properties

### bone

> `readonly` **bone**: `string` \| `number`

Defined in: [src/animation/animation-ik.ts:517](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L517)

***

### enabled

> **enabled**: `boolean`

Defined in: [src/animation/animation-ik.ts:515](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L515)

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`enabled`](../interfaces/AnimationConstraint.md#enabled)

***

### influence

> **influence**: `number`

Defined in: [src/animation/animation-ik.ts:519](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L519)

***

### order

> **order**: `number`

Defined in: [src/animation/animation-ik.ts:516](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L516)

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`order`](../interfaces/AnimationConstraint.md#order)

***

### target

> `readonly` **target**: [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

Defined in: [src/animation/animation-ik.ts:518](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L518)

## Methods

### apply()

> **apply**(`context`): `void`

Defined in: [src/animation/animation-ik.ts:529](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L529)

#### Parameters

##### context

[`AnimationIKContext`](../interfaces/AnimationIKContext.md)

#### Returns

`void`

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`apply`](../interfaces/AnimationConstraint.md#apply)
