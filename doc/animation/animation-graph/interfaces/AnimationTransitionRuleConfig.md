[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-graph](../README.md) / AnimationTransitionRuleConfig

# Interface: AnimationTransitionRuleConfig

Defined in: [src/animation/animation-graph.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-graph.ts#L31)

动画过渡规则配置。

## Properties

### conditions?

> `optional` **conditions?**: [`AnimationTransitionCondition`](AnimationTransitionCondition.md)[]

Defined in: [src/animation/animation-graph.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-graph.ts#L39)

全部条件满足才触发

***

### duration?

> `optional` **duration?**: `number`

Defined in: [src/animation/animation-graph.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-graph.ts#L36)

过渡时长，默认 0.2s

***

### easing?

> `optional` **easing?**: [`AnimationGraphEasing`](../type-aliases/AnimationGraphEasing.md)

Defined in: [src/animation/animation-graph.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-graph.ts#L37)

***

### exitTime?

> `optional` **exitTime?**: `number`

Defined in: [src/animation/animation-graph.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-graph.ts#L41)

归一化时间下限（0~1），默认 0

***

### from

> **from**: `string`

Defined in: [src/animation/animation-graph.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-graph.ts#L33)

来源状态名称，'*' 表示任意状态

***

### interrupt?

> `optional` **interrupt?**: `boolean`

Defined in: [src/animation/animation-graph.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-graph.ts#L43)

过渡中是否允许被其它规则打断

***

### to

> **to**: `string`

Defined in: [src/animation/animation-graph.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-graph.ts#L34)
