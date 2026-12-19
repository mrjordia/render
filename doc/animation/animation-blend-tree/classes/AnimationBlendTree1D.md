[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-blend-tree](../README.md) / AnimationBlendTree1D

# Class: AnimationBlendTree1D

Defined in: [src/animation/animation-blend-tree.ts:45](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-blend-tree.ts#L45)

1D 混合树：按单个参数在相邻阈值之间线性混合

## Implements

- [`AnimationBlendTree`](../interfaces/AnimationBlendTree.md)

## Constructors

### Constructor

> **new AnimationBlendTree1D**(`parameter`, `samples`): `AnimationBlendTree1D`

Defined in: [src/animation/animation-blend-tree.ts:49](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-blend-tree.ts#L49)

#### Parameters

##### parameter

`string`

##### samples

[`AnimationBlendSample1D`](../interfaces/AnimationBlendSample1D.md)[]

#### Returns

`AnimationBlendTree1D`

## Properties

### parameterNames

> `readonly` **parameterNames**: readonly `string`[]

Defined in: [src/animation/animation-blend-tree.ts:46](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-blend-tree.ts#L46)

#### Implementation of

[`AnimationBlendTree`](../interfaces/AnimationBlendTree.md).[`parameterNames`](../interfaces/AnimationBlendTree.md#parameternames)

***

### samples

> `readonly` **samples**: readonly [`AnimationBlendSample1D`](../interfaces/AnimationBlendSample1D.md)[]

Defined in: [src/animation/animation-blend-tree.ts:47](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-blend-tree.ts#L47)

## Methods

### evaluate()

> **evaluate**(`read`, `out`): `void`

Defined in: [src/animation/animation-blend-tree.ts:63](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-blend-tree.ts#L63)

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

Defined in: [src/animation/animation-blend-tree.ts:57](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-blend-tree.ts#L57)

#### Returns

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)[]

#### Implementation of

[`AnimationBlendTree`](../interfaces/AnimationBlendTree.md).[`getClips`](../interfaces/AnimationBlendTree.md#getclips)
