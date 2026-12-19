[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / RenderViewPlan

# Interface: RenderViewPlan

Defined in: [src/core/render/multiview-plan.ts:209](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L209)

单个视口的计划结果。

## Properties

### canvasOutput

> **canvasOutput**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:215](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L215)

是否输出到 Canvas（等价于 `Viewport.canvasOutputMode !== null`）。

***

### clearIntent

> **clearIntent**: [`CLEAR_INTENT`](../enumerations/CLEAR_INTENT.md)

Defined in: [src/core/render/multiview-plan.ts:227](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L227)

颜色清屏意图。

***

### depthShared

> **depthShared**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:229](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L229)

深度是否与组共享。

***

### enabled

> **enabled**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:213](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L213)

***

### index

> **index**: `number`

Defined in: [src/core/render/multiview-plan.ts:212](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L212)

***

### materialEncodesOutput

> **materialEncodesOutput**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:223](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L223)

材质是否直接编码最终输出（`Viewport.materialEncodesOutput`）。

***

### name

> **name**: `string`

Defined in: [src/core/render/multiview-plan.ts:211](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L211)

***

### needsOutputPass

> **needsOutputPass**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:225](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L225)

是否需要 `OutputPass` 输出。

***

### postScope

> **postScope**: [`POST_SCOPE`](../enumerations/POST_SCOPE.md)

Defined in: [src/core/render/multiview-plan.ts:231](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L231)

后处理作用域（当前只有 NONE / VIEW）。

***

### presentOwner

> **presentOwner**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:221](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L221)

是否为最终 OutputPass 的所有者（过渡实现）。

***

### presentTarget

> **presentTarget**: [`PRESENT_TARGET_KIND`](../enumerations/PRESENT_TARGET_KIND.md)

Defined in: [src/core/render/multiview-plan.ts:217](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L217)

***

### sceneTarget

> **sceneTarget**: [`SCENE_TARGET_KIND`](../enumerations/SCENE_TARGET_KIND.md)

Defined in: [src/core/render/multiview-plan.ts:216](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L216)

***

### shared

> **shared**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:219](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L219)

是否使用 Canvas 级共享场景目标。

***

### viewId

> **viewId**: `string`

Defined in: [src/core/render/multiview-plan.ts:210](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L210)
