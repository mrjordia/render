[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-ik](../README.md) / CCDIKSolver

# Class: CCDIKSolver

Defined in: [src/animation/animation-ik.ts:185](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L185)

循环坐标下降 IK，适用于任意骨骼链

## Extended by

- [`TwoBoneIK`](TwoBoneIK.md)

## Implements

- [`AnimationIKSolver`](../interfaces/AnimationIKSolver.md)

## Constructors

### Constructor

> **new CCDIKSolver**(`config`): `CCDIKSolver`

Defined in: [src/animation/animation-ik.ts:194](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L194)

#### Parameters

##### config

[`CCDIKSolverConfig`](../interfaces/CCDIKSolverConfig.md)

#### Returns

`CCDIKSolver`

## Properties

### chain

> `readonly` **chain**: (`string` \| `number`)[]

Defined in: [src/animation/animation-ik.ts:188](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L188)

***

### enabled

> **enabled**: `boolean`

Defined in: [src/animation/animation-ik.ts:186](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L186)

#### Implementation of

[`AnimationIKSolver`](../interfaces/AnimationIKSolver.md).[`enabled`](../interfaces/AnimationIKSolver.md#enabled)

***

### influence

> **influence**: `number`

Defined in: [src/animation/animation-ik.ts:192](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L192)

***

### maxIterations

> **maxIterations**: `number`

Defined in: [src/animation/animation-ik.ts:190](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L190)

***

### order

> **order**: `number`

Defined in: [src/animation/animation-ik.ts:187](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L187)

#### Implementation of

[`AnimationIKSolver`](../interfaces/AnimationIKSolver.md).[`order`](../interfaces/AnimationIKSolver.md#order)

***

### target

> `readonly` **target**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/animation-ik.ts:189](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L189)

***

### tolerance

> **tolerance**: `number`

Defined in: [src/animation/animation-ik.ts:191](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L191)

## Methods

### solve()

> **solve**(`context`): `void`

Defined in: [src/animation/animation-ik.ts:215](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-ik.ts#L215)

#### Parameters

##### context

[`AnimationIKContext`](../interfaces/AnimationIKContext.md)

#### Returns

`void`

#### Implementation of

[`AnimationIKSolver`](../interfaces/AnimationIKSolver.md).[`solve`](../interfaces/AnimationIKSolver.md#solve)
