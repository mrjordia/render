[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/morph-component](../README.md) / MorphComponentConfig

# Interface: MorphComponentConfig

Defined in: [src/animation/morph-component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/morph-component.ts#L11)

Morph target 权重组件。

当前实现使用 CPU morph：权重变化时重算顶点并更新现有 vertex buffer。
一个 geometry 可被多个实例共享，因此 MorphComponent 的权重是实例级状态。

## Extends

- [`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md)

## Properties

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md).[`name`](../../../core/component/interfaces/ComponentConfig.md#name)

***

### ownsGeometry?

> `optional` **ownsGeometry?**: `boolean`

Defined in: [src/animation/morph-component.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/morph-component.ts#L13)

几何体是否是本实例独占（由 morph 克隆产生），销毁组件时一并释放
