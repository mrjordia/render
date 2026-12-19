[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-state-node](../README.md) / AnimationStateNode

# Class: AnimationStateNode

Defined in: [src/animation/animation-state-node.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L31)

动画图中的状态节点：负责创建/播放自身 clip 对应的 Action，
并按混合树输出设置每个 Action 的权重。

## Constructors

### Constructor

> **new AnimationStateNode**(`config`): `AnimationStateNode`

Defined in: [src/animation/animation-state-node.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L42)

#### Parameters

##### config

[`AnimationStateNodeConfig`](../interfaces/AnimationStateNodeConfig.md)

#### Returns

`AnimationStateNode`

## Properties

### blendTree

> `readonly` **blendTree**: [`AnimationBlendTree`](../../animation-blend-tree/interfaces/AnimationBlendTree.md) \| `null`

Defined in: [src/animation/animation-state-node.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L34)

***

### clip

> `readonly` **clip**: [`AnimationClip`](../../animation-clip/classes/AnimationClip.md) \| `null`

Defined in: [src/animation/animation-state-node.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L35)

***

### config

> `readonly` **config**: `Readonly`\<[`AnimationStateNodeConfig`](../interfaces/AnimationStateNodeConfig.md)\>

Defined in: [src/animation/animation-state-node.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L33)

***

### name

> `readonly` **name**: `string`

Defined in: [src/animation/animation-state-node.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L32)

## Accessors

### actions

#### Get Signature

> **get** **actions**(): `ReadonlyMap`\<[`AnimationClip`](../../animation-clip/classes/AnimationClip.md), [`AnimationAction`](../../animation-action/classes/AnimationAction.md)\>

Defined in: [src/animation/animation-state-node.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L54)

##### Returns

`ReadonlyMap`\<[`AnimationClip`](../../animation-clip/classes/AnimationClip.md), [`AnimationAction`](../../animation-action/classes/AnimationAction.md)\>

***

### lastWeights

#### Get Signature

> **get** **lastWeights**(): `ReadonlyMap`\<[`AnimationClip`](../../animation-clip/classes/AnimationClip.md), `number`\>

Defined in: [src/animation/animation-state-node.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L58)

##### Returns

`ReadonlyMap`\<[`AnimationClip`](../../animation-clip/classes/AnimationClip.md), `number`\>

## Methods

### applyWeights()

> **applyWeights**(`stateWeight`, `read`): `void`

Defined in: [src/animation/animation-state-node.ts:105](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L105)

应用本状态的权重。

#### Parameters

##### stateWeight

`number`

状态在状态机中的总权重

##### read

[`AnimationBlendTreeParameterReader`](../../animation-blend-tree/type-aliases/AnimationBlendTreeParameterReader.md)

#### Returns

`void`

***

### ensureActions()

> **ensureActions**(`component`): `void`

Defined in: [src/animation/animation-state-node.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L62)

#### Parameters

##### component

[`AnimationComponent`](../../animation-component/classes/AnimationComponent.md)

#### Returns

`void`

***

### enter()

> **enter**(`component`): `void`

Defined in: [src/animation/animation-state-node.ts:84](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L84)

#### Parameters

##### component

[`AnimationComponent`](../../animation-component/classes/AnimationComponent.md)

#### Returns

`void`

***

### exit()

> **exit**(`component`): `void`

Defined in: [src/animation/animation-state-node.ts:95](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L95)

#### Parameters

##### component

[`AnimationComponent`](../../animation-component/classes/AnimationComponent.md)

#### Returns

`void`

***

### getClips()

> **getClips**(): [`AnimationClip`](../../animation-clip/classes/AnimationClip.md)[]

Defined in: [src/animation/animation-state-node.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L49)

#### Returns

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)[]

***

### getNormalizedTime()

> **getNormalizedTime**(): `number`

Defined in: [src/animation/animation-state-node.ts:128](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L128)

用于 exitTime 判断；取第一个 Action 的归一化时间

#### Returns

`number`

***

### getWeightSum()

> **getWeightSum**(): `number`

Defined in: [src/animation/animation-state-node.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L137)

#### Returns

`number`
