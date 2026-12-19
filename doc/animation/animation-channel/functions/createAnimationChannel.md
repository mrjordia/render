[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-channel](../README.md) / createAnimationChannel

# Function: createAnimationChannel()

> **createAnimationChannel**(`options`): [`AnimationChannel`](../interfaces/AnimationChannel.md)

Defined in: [src/animation/animation-channel.ts:52](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-channel.ts#L52)

创建并校验通道。
数据非法时抛错，避免把坏数据带进每帧采样。

## Parameters

### options

[`CreateAnimationChannelOptions`](../interfaces/CreateAnimationChannelOptions.md)

## Returns

[`AnimationChannel`](../interfaces/AnimationChannel.md)
