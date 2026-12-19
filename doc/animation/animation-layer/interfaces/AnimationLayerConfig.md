[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-layer](../README.md) / AnimationLayerConfig

# Interface: AnimationLayerConfig

Defined in: [src/animation/animation-layer.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L14)

动画层配置。

## Properties

### blendMode?

> `optional` **blendMode?**: [`ANIMATION_BLEND_MODE`](../../../constant/enumerations/ANIMATION_BLEND_MODE.md)

Defined in: [src/animation/animation-layer.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L20)

混合模式，默认 NORMAL

***

### boneMask?

> `optional` **boneMask?**: `number`[] \| `Set`\<`number`\> \| ((`boneIndex`, `boneName`) => `boolean`) \| `null`

Defined in: [src/animation/animation-layer.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L24)

骨骼遮罩，未设置表示影响全部骨骼

***

### name

> **name**: `string`

Defined in: [src/animation/animation-layer.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L16)

层名称

***

### order?

> `optional` **order?**: `number`

Defined in: [src/animation/animation-layer.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L22)

层排序，越小越先应用，默认 0

***

### weight?

> `optional` **weight?**: `number`

Defined in: [src/animation/animation-layer.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L18)

层权重，0~1，默认 1
