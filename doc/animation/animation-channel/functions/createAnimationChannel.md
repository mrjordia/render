[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-channel](../README.md) / createAnimationChannel

# Function: createAnimationChannel()

> **createAnimationChannel**(`options`): [`AnimationChannel`](../interfaces/AnimationChannel.md)

Defined in: [src/animation/animation-channel.ts:52](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/animation/animation-channel.ts#L52)

创建并校验通道。
数据非法时抛错，避免把坏数据带进每帧采样。

## Parameters

### options

[`CreateAnimationChannelOptions`](../interfaces/CreateAnimationChannelOptions.md)

## Returns

[`AnimationChannel`](../interfaces/AnimationChannel.md)
