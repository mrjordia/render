[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-clip-optimizer](../README.md) / AnimationClipOptimizer

# Class: AnimationClipOptimizer

Defined in: [src/animation/animation-clip-optimizer.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip-optimizer.ts#L107)

动画剪辑工具：关键帧精简与固定帧率烘焙。

精简只处理 LINEAR 通道；CUBICSPLINE 保留全部关键帧，STEP 保留跳变语义。

## Constructors

### Constructor

> **new AnimationClipOptimizer**(): `AnimationClipOptimizer`

#### Returns

`AnimationClipOptimizer`

## Methods

### bakeClip()

> `static` **bakeClip**(`clip`, `options?`): [`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

Defined in: [src/animation/animation-clip-optimizer.ts:190](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip-optimizer.ts#L190)

以固定帧率采样全部通道，生成 LINEAR 烘焙剪辑

#### Parameters

##### clip

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

##### options?

[`BakeAnimationOptions`](../interfaces/BakeAnimationOptions.md) = `{}`

#### Returns

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

***

### reduceKeyframes()

> `static` **reduceKeyframes**(`clip`, `options?`): [`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

Defined in: [src/animation/animation-clip-optimizer.ts:112](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-clip-optimizer.ts#L112)

用 Douglas-Peucker 风格的贪心误差判断移除冗余关键帧。
返回新的 AnimationClip，不修改输入。

#### Parameters

##### clip

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

##### options?

[`ReduceKeyframesOptions`](../interfaces/ReduceKeyframesOptions.md) = `{}`

#### Returns

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)
