[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-ik](../README.md) / FABRIKSolver

# Class: FABRIKSolver

Defined in: [src/animation/animation-ik.ts:271](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L271)

FABRIK：位置迭代 + 关节旋转回写

## Implements

- [`AnimationIKSolver`](../interfaces/AnimationIKSolver.md)

## Constructors

### Constructor

> **new FABRIKSolver**(`config`): `FABRIKSolver`

Defined in: [src/animation/animation-ik.ts:282](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L282)

#### Parameters

##### config

[`FABRIKSolverConfig`](../interfaces/FABRIKSolverConfig.md)

#### Returns

`FABRIKSolver`

## Properties

### chain

> `readonly` **chain**: (`string` \| `number`)[]

Defined in: [src/animation/animation-ik.ts:274](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L274)

***

### enabled

> **enabled**: `boolean`

Defined in: [src/animation/animation-ik.ts:272](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L272)

#### Implementation of

[`AnimationIKSolver`](../interfaces/AnimationIKSolver.md).[`enabled`](../interfaces/AnimationIKSolver.md#enabled)

***

### influence

> **influence**: `number`

Defined in: [src/animation/animation-ik.ts:278](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L278)

***

### maxIterations

> **maxIterations**: `number`

Defined in: [src/animation/animation-ik.ts:276](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L276)

***

### order

> **order**: `number`

Defined in: [src/animation/animation-ik.ts:273](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L273)

#### Implementation of

[`AnimationIKSolver`](../interfaces/AnimationIKSolver.md).[`order`](../interfaces/AnimationIKSolver.md#order)

***

### target

> `readonly` **target**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/animation-ik.ts:275](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L275)

***

### tolerance

> **tolerance**: `number`

Defined in: [src/animation/animation-ik.ts:277](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L277)

## Methods

### solve()

> **solve**(`context`): `void`

Defined in: [src/animation/animation-ik.ts:303](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L303)

#### Parameters

##### context

[`AnimationIKContext`](../interfaces/AnimationIKContext.md)

#### Returns

`void`

#### Implementation of

[`AnimationIKSolver`](../interfaces/AnimationIKSolver.md).[`solve`](../interfaces/AnimationIKSolver.md#solve)
