[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-blend-tree](../README.md) / AnimationBlendTree2D

# Class: AnimationBlendTree2D

Defined in: [src/animation/animation-blend-tree.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L103)

2D 混合树：使用反距离权重（IDW）混合样本。
相比 Delaunay 三角化实现简单，参数点落在样本外时仍然连续。

## Implements

- [`AnimationBlendTree`](../interfaces/AnimationBlendTree.md)

## Constructors

### Constructor

> **new AnimationBlendTree2D**(`parameterX`, `parameterY`, `samples`): `AnimationBlendTree2D`

Defined in: [src/animation/animation-blend-tree.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L109)

#### Parameters

##### parameterX

`string`

##### parameterY

`string`

##### samples

[`AnimationBlendSample2D`](../interfaces/AnimationBlendSample2D.md)[]

#### Returns

`AnimationBlendTree2D`

## Properties

### parameterNames

> `readonly` **parameterNames**: readonly `string`[]

Defined in: [src/animation/animation-blend-tree.ts:104](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L104)

#### Implementation of

[`AnimationBlendTree`](../interfaces/AnimationBlendTree.md).[`parameterNames`](../interfaces/AnimationBlendTree.md#parameternames)

***

### samples

> `readonly` **samples**: readonly [`AnimationBlendSample2D`](../interfaces/AnimationBlendSample2D.md)[]

Defined in: [src/animation/animation-blend-tree.ts:105](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L105)

## Methods

### evaluate()

> **evaluate**(`read`, `out`): `void`

Defined in: [src/animation/animation-blend-tree.ts:126](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L126)

将当前参数映射为 clip -> 权重；out 会被清空。
同一 clip 多次出现时权重累加。

#### Parameters

##### read

[`AnimationBlendTreeParameterReader`](../type-aliases/AnimationBlendTreeParameterReader.md)

##### out

`Map`\<[`AnimationClip`](../../animation-clip/classes/AnimationClip.md), `number`\>

#### Returns

`void`

#### Implementation of

[`AnimationBlendTree`](../interfaces/AnimationBlendTree.md).[`evaluate`](../interfaces/AnimationBlendTree.md#evaluate)

***

### getClips()

> **getClips**(): [`AnimationClip`](../../animation-clip/classes/AnimationClip.md)[]

Defined in: [src/animation/animation-blend-tree.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L120)

#### Returns

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)[]

#### Implementation of

[`AnimationBlendTree`](../interfaces/AnimationBlendTree.md).[`getClips`](../interfaces/AnimationBlendTree.md#getclips)
