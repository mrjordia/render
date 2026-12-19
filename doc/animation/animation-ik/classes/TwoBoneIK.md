[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-ik](../README.md) / TwoBoneIK

# Class: TwoBoneIK

Defined in: [src/animation/animation-ik.ts:255](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L255)

两点 IK：CCD 的专用封装，适用于手臂/腿部

## Extends

- [`CCDIKSolver`](CCDIKSolver.md)

## Constructors

### Constructor

> **new TwoBoneIK**(`config`): `TwoBoneIK`

Defined in: [src/animation/animation-ik.ts:256](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L256)

#### Parameters

##### config

`Omit`\<[`CCDIKSolverConfig`](../interfaces/CCDIKSolverConfig.md), `"maxIterations"`\> & `object`

#### Returns

`TwoBoneIK`

#### Overrides

[`CCDIKSolver`](CCDIKSolver.md).[`constructor`](CCDIKSolver.md#constructor)

## Properties

### chain

> `readonly` **chain**: (`string` \| `number`)[]

Defined in: [src/animation/animation-ik.ts:188](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L188)

#### Inherited from

[`CCDIKSolver`](CCDIKSolver.md).[`chain`](CCDIKSolver.md#chain)

***

### enabled

> **enabled**: `boolean`

Defined in: [src/animation/animation-ik.ts:186](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L186)

#### Inherited from

[`CCDIKSolver`](CCDIKSolver.md).[`enabled`](CCDIKSolver.md#enabled)

***

### influence

> **influence**: `number`

Defined in: [src/animation/animation-ik.ts:192](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L192)

#### Inherited from

[`CCDIKSolver`](CCDIKSolver.md).[`influence`](CCDIKSolver.md#influence)

***

### maxIterations

> **maxIterations**: `number`

Defined in: [src/animation/animation-ik.ts:190](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L190)

#### Inherited from

[`CCDIKSolver`](CCDIKSolver.md).[`maxIterations`](CCDIKSolver.md#maxiterations)

***

### order

> **order**: `number`

Defined in: [src/animation/animation-ik.ts:187](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L187)

#### Inherited from

[`CCDIKSolver`](CCDIKSolver.md).[`order`](CCDIKSolver.md#order)

***

### target

> `readonly` **target**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/animation-ik.ts:189](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L189)

#### Inherited from

[`CCDIKSolver`](CCDIKSolver.md).[`target`](CCDIKSolver.md#target)

***

### tolerance

> **tolerance**: `number`

Defined in: [src/animation/animation-ik.ts:191](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L191)

#### Inherited from

[`CCDIKSolver`](CCDIKSolver.md).[`tolerance`](CCDIKSolver.md#tolerance)

## Methods

### solve()

> **solve**(`context`): `void`

Defined in: [src/animation/animation-ik.ts:215](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L215)

#### Parameters

##### context

[`AnimationIKContext`](../interfaces/AnimationIKContext.md)

#### Returns

`void`

#### Inherited from

[`CCDIKSolver`](CCDIKSolver.md).[`solve`](CCDIKSolver.md#solve)
