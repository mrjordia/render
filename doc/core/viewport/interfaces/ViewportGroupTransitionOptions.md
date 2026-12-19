[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/viewport](../README.md) / ViewportGroupTransitionOptions

# Interface: ViewportGroupTransitionOptions

Defined in: [src/core/viewport.ts:85](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L85)

`renderingGroupId` 切换（开启新 RenderPass）时的附件加载策略。
默认清深度、清模板（各渲染组互相独立）；保留模板可让模板遮罩跨组复用。

## Properties

### preserveDepth?

> `optional` **preserveDepth?**: `boolean`

Defined in: [src/core/viewport.ts:87](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L87)

切换渲染组时保留深度（默认 false = 清深度）

***

### preserveStencil?

> `optional` **preserveStencil?**: `boolean`

Defined in: [src/core/viewport.ts:89](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L89)

切换渲染组时保留模板（默认 false = 清模板）
