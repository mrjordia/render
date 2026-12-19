[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/root-motion](../README.md) / RootMotionOptions

# Interface: RootMotionOptions

Defined in: [src/animation/root-motion.ts:5](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/root-motion.ts#L5)

根运动（Root Motion）选项。

## Properties

### applyToEntity?

> `optional` **applyToEntity?**: `boolean`

Defined in: [src/animation/root-motion.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/root-motion.ts#L13)

是否把 delta 直接写入实体 Transform，默认 true

***

### boneIndex?

> `optional` **boneIndex?**: `number`

Defined in: [src/animation/root-motion.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/root-motion.ts#L11)

根骨骼索引；优先级高于 boneName

***

### boneName?

> `optional` **boneName?**: `string`

Defined in: [src/animation/root-motion.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/root-motion.ts#L9)

根骨骼名称；默认使用 skeleton.rootBoneIndex

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/animation/root-motion.ts:7](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/root-motion.ts#L7)

是否启用根运动提取，默认 false

***

### stripTranslation?

> `optional` **stripTranslation?**: `boolean`

Defined in: [src/animation/root-motion.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/root-motion.ts#L15)

是否把根骨骼平移从最终姿态中剥离，默认 true
