[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-target](../README.md) / AnimationTarget

# Interface: AnimationTarget

Defined in: [src/animation/animation-target.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-target.ts#L41)

通用动画目标。
- BONE：key = 骨骼索引，property = translation / rotation / scale；
- NODE：key = glTF node 索引或用户自定义节点 key，property 同上；
- MORPH：key = 节点/网格 key，property = weights；
- MATERIAL：key = 材质 key，property = 属性名；
- CUSTOM：key = 绑定 key，property = 子属性名。

## Properties

### index?

> `optional` **index?**: `number`

Defined in: [src/animation/animation-target.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-target.ts#L49)

可选数组下标（morph 权重、材质数组属性等）

***

### key

> **key**: `string` \| `number`

Defined in: [src/animation/animation-target.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-target.ts#L45)

目标标识（骨骼索引 / 节点 key / 材质 key 等）。

***

### kind

> **kind**: [`ANIMATION_TARGET_KIND`](../enumerations/ANIMATION_TARGET_KIND.md)

Defined in: [src/animation/animation-target.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-target.ts#L43)

目标种类。

***

### property

> **property**: `string`

Defined in: [src/animation/animation-target.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-target.ts#L47)

属性名（如 translation / rotation / scale / weights）。
