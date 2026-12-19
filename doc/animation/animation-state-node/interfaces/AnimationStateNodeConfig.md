[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-state-node](../README.md) / AnimationStateNodeConfig

# Interface: AnimationStateNodeConfig

Defined in: [src/animation/animation-state-node.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L11)

动画状态节点配置。

## Properties

### additive?

> `optional` **additive?**: `boolean`

Defined in: [src/animation/animation-state-node.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L22)

***

### blendTree?

> `optional` **blendTree?**: [`AnimationBlendTree`](../../animation-blend-tree/interfaces/AnimationBlendTree.md)

Defined in: [src/animation/animation-state-node.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L16)

混合树状态

***

### clip?

> `optional` **clip?**: [`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

Defined in: [src/animation/animation-state-node.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L14)

单剪辑状态；与 blendTree 二选一

***

### holdLastFrame?

> `optional` **holdLastFrame?**: `boolean`

Defined in: [src/animation/animation-state-node.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L24)

ONCE 完成后是否保留末帧，默认 true

***

### layerName?

> `optional` **layerName?**: `string`

Defined in: [src/animation/animation-state-node.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L18)

所在动画层，默认 base

***

### loop?

> `optional` **loop?**: `boolean`

Defined in: [src/animation/animation-state-node.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L21)

是否循环，默认 true

***

### name

> **name**: `string`

Defined in: [src/animation/animation-state-node.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L12)

***

### speed?

> `optional` **speed?**: `number`

Defined in: [src/animation/animation-state-node.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-state-node.ts#L19)
