[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-ik](../README.md) / LookAtConstraint

# Class: LookAtConstraint

Defined in: [src/animation/animation-ik.ts:414](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L414)

让骨骼前向轴始终朝向目标

## Implements

- [`AnimationConstraint`](../interfaces/AnimationConstraint.md)

## Constructors

### Constructor

> **new LookAtConstraint**(`config`): `LookAtConstraint`

Defined in: [src/animation/animation-ik.ts:422](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L422)

#### Parameters

##### config

[`LookAtConstraintConfig`](../interfaces/LookAtConstraintConfig.md)

#### Returns

`LookAtConstraint`

## Properties

### bone

> `readonly` **bone**: `string` \| `number`

Defined in: [src/animation/animation-ik.ts:417](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L417)

***

### enabled

> **enabled**: `boolean`

Defined in: [src/animation/animation-ik.ts:415](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L415)

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`enabled`](../interfaces/AnimationConstraint.md#enabled)

***

### forwardAxis

> `readonly` **forwardAxis**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/animation-ik.ts:419](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L419)

***

### influence

> **influence**: `number`

Defined in: [src/animation/animation-ik.ts:420](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L420)

***

### order

> **order**: `number`

Defined in: [src/animation/animation-ik.ts:416](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L416)

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`order`](../interfaces/AnimationConstraint.md#order)

***

### target

> `readonly` **target**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/animation-ik.ts:418](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L418)

## Methods

### apply()

> **apply**(`context`): `void`

Defined in: [src/animation/animation-ik.ts:433](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L433)

#### Parameters

##### context

[`AnimationIKContext`](../interfaces/AnimationIKContext.md)

#### Returns

`void`

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`apply`](../interfaces/AnimationConstraint.md#apply)
