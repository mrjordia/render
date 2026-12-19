[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-ik](../README.md) / PositionConstraint

# Class: PositionConstraint

Defined in: [src/animation/animation-ik.ts:474](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L474)

将骨骼世界位置约束到目标点（会改变骨骼本地平移）

## Implements

- [`AnimationConstraint`](../interfaces/AnimationConstraint.md)

## Constructors

### Constructor

> **new PositionConstraint**(`config`): `PositionConstraint`

Defined in: [src/animation/animation-ik.ts:481](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L481)

#### Parameters

##### config

[`PositionConstraintConfig`](../interfaces/PositionConstraintConfig.md)

#### Returns

`PositionConstraint`

## Properties

### bone

> `readonly` **bone**: `string` \| `number`

Defined in: [src/animation/animation-ik.ts:477](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L477)

***

### enabled

> **enabled**: `boolean`

Defined in: [src/animation/animation-ik.ts:475](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L475)

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`enabled`](../interfaces/AnimationConstraint.md#enabled)

***

### influence

> **influence**: `number`

Defined in: [src/animation/animation-ik.ts:479](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L479)

***

### order

> **order**: `number`

Defined in: [src/animation/animation-ik.ts:476](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L476)

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`order`](../interfaces/AnimationConstraint.md#order)

***

### target

> `readonly` **target**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/animation-ik.ts:478](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L478)

## Methods

### apply()

> **apply**(`context`): `void`

Defined in: [src/animation/animation-ik.ts:489](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L489)

#### Parameters

##### context

[`AnimationIKContext`](../interfaces/AnimationIKContext.md)

#### Returns

`void`

#### Implementation of

[`AnimationConstraint`](../interfaces/AnimationConstraint.md).[`apply`](../interfaces/AnimationConstraint.md#apply)
