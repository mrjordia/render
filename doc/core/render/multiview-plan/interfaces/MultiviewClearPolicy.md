[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / MultiviewClearPolicy

# Interface: MultiviewClearPolicy

Defined in: [src/core/render/multiview-plan.ts:135](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L135)

只描述**谁负责清**，不描述具体 `loadOp`：
具体值仍由 `ClearPass` 结合配置与清屏令牌解析。

## Properties

### canvasColorOwnerId

> **canvasColorOwnerId**: `string` \| `null`

Defined in: [src/core/render/multiview-plan.ts:139](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L139)

Canvas 颜色：由该视口负责清屏（直接写 Canvas 的首个视口）。

***

### sceneColorOwnerId

> **sceneColorOwnerId**: `string` \| `null`

Defined in: [src/core/render/multiview-plan.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L137)

共享场景颜色目标：由该视口负责清屏；`null` 表示不共享。

***

### sharedDepth

> **sharedDepth**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L141)

共享颜色与深度是否一起由组管理。
