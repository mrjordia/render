[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/bone-attachment-component](../README.md) / BoneAttachmentComponentConfig

# Interface: BoneAttachmentComponentConfig

Defined in: [src/animation/bone-attachment-component.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L12)

骨骼挂点组件配置。

## Extends

- [`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md)

## Properties

### bone?

> `optional` **bone?**: `string` \| `number`

Defined in: [src/animation/bone-attachment-component.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L14)

目标骨骼名称或索引

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md).[`name`](../../../core/component/interfaces/ComponentConfig.md#name)

***

### offset?

> `optional` **offset?**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/animation/bone-attachment-component.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L18)

骨骼空间附加偏移，默认单位矩阵

***

### skeletonEntity?

> `optional` **skeletonEntity?**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null`

Defined in: [src/animation/bone-attachment-component.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L16)

骨架所在实体；不填时沿当前实体父链查找
