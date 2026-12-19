[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-blend-tree](../README.md) / AnimationBlendTree

# Interface: AnimationBlendTree

Defined in: [src/animation/animation-blend-tree.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L29)

动画混合树：按参数在多个姿态间做 1D / 2D 混合。

## Properties

### parameterNames

> `readonly` **parameterNames**: readonly `string`[]

Defined in: [src/animation/animation-blend-tree.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L30)

## Methods

### evaluate()

> **evaluate**(`read`, `out`): `void`

Defined in: [src/animation/animation-blend-tree.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L36)

将当前参数映射为 clip -> 权重；out 会被清空。
同一 clip 多次出现时权重累加。

#### Parameters

##### read

[`AnimationBlendTreeParameterReader`](../type-aliases/AnimationBlendTreeParameterReader.md)

##### out

`Map`\<[`AnimationClip`](../../animation-clip/classes/AnimationClip.md), `number`\>

#### Returns

`void`

***

### getClips()

> **getClips**(): [`AnimationClip`](../../animation-clip/classes/AnimationClip.md)[]

Defined in: [src/animation/animation-blend-tree.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-blend-tree.ts#L31)

#### Returns

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)[]
