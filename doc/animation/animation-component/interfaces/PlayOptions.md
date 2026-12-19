[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-component](../README.md) / PlayOptions

# Interface: PlayOptions

Defined in: [src/animation/animation-component.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-component.ts#L54)

动画播放选项（循环 / 速度 / 淡入等）。

## Properties

### additive?

> `optional` **additive?**: `boolean`

Defined in: [src/animation/animation-component.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-component.ts#L64)

是否以加法方式叠加

***

### holdLastFrame?

> `optional` **holdLastFrame?**: `boolean`

Defined in: [src/animation/animation-component.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-component.ts#L69)

ONCE 播放完成后是否保留最后一帧；默认沿用状态当前值（初始 true）。
传 false 时完成后自动移出活跃列表，姿态回落到其他动画 / bind。

***

### layer?

> `optional` **layer?**: `string` \| [`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

Defined in: [src/animation/animation-component.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-component.ts#L56)

播放所在层，可传层名称或层实例；传名称时不存在会自动创建

***

### reverse?

> `optional` **reverse?**: `boolean`

Defined in: [src/animation/animation-component.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-component.ts#L58)

是否倒放

***

### speed?

> `optional` **speed?**: `number`

Defined in: [src/animation/animation-component.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-component.ts#L60)

播放速度倍率

***

### weight?

> `optional` **weight?**: `number`

Defined in: [src/animation/animation-component.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-component.ts#L62)

混合权重
