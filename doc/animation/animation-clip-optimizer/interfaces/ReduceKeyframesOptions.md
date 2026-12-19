[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-clip-optimizer](../README.md) / ReduceKeyframesOptions

# Interface: ReduceKeyframesOptions

Defined in: [src/animation/animation-clip-optimizer.ts:14](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-clip-optimizer.ts#L14)

关键帧精简（reduce）选项。

## Properties

### keepEvents?

> `optional` **keepEvents?**: `boolean`

Defined in: [src/animation/animation-clip-optimizer.ts:18](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-clip-optimizer.ts#L18)

是否保留事件，默认 true

***

### nameSuffix?

> `optional` **nameSuffix?**: `string`

Defined in: [src/animation/animation-clip-optimizer.ts:20](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-clip-optimizer.ts#L20)

新 clip 名称后缀，默认 _reduced

***

### tolerance?

> `optional` **tolerance?**: `number`

Defined in: [src/animation/animation-clip-optimizer.ts:16](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-clip-optimizer.ts#L16)

允许的最大误差；位置/缩放为分量误差，四元数为弧度
