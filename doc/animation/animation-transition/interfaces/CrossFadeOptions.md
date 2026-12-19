[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-transition](../README.md) / CrossFadeOptions

# Interface: CrossFadeOptions

Defined in: [src/animation/animation-transition.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L25)

交叉淡化（cross-fade）过渡选项。

## Properties

### easing?

> `optional` **easing?**: [`CrossFadeEasing`](../type-aliases/CrossFadeEasing.md)

Defined in: [src/animation/animation-transition.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L31)

缓动函数，默认线性

***

### fadeMode?

> `optional` **fadeMode?**: [`TransitionFadeMode`](../type-aliases/TransitionFadeMode.md)

Defined in: [src/animation/animation-transition.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L39)

淡入方式，默认 weight

***

### fromWeight?

> `optional` **fromWeight?**: `number`

Defined in: [src/animation/animation-transition.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L27)

起始动画的初始权重，默认取其当前权重（为 0 时使用 1）

***

### interrupt?

> `optional` **interrupt?**: [`TransitionInterruptMode`](../type-aliases/TransitionInterruptMode.md)

Defined in: [src/animation/animation-transition.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L41)

打断策略，默认 none

***

### onComplete?

> `optional` **onComplete?**: () => `void`

Defined in: [src/animation/animation-transition.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L43)

过渡完成回调

#### Returns

`void`

***

### stopFromOnComplete?

> `optional` **stopFromOnComplete?**: `boolean`

Defined in: [src/animation/animation-transition.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L33)

过渡完成后是否停止起始动画，默认 true

***

### syncMarker?

> `optional` **syncMarker?**: `number`

Defined in: [src/animation/animation-transition.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L37)

marker 模式下目标动画要跳转到的时间（秒）

***

### syncMode?

> `optional` **syncMode?**: [`TransitionSyncMode`](../type-aliases/TransitionSyncMode.md)

Defined in: [src/animation/animation-transition.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L35)

同步模式，默认 none

***

### toWeight?

> `optional` **toWeight?**: `number`

Defined in: [src/animation/animation-transition.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-transition.ts#L29)

目标动画的最终权重，默认 1
