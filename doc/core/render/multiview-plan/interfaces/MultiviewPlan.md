[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / MultiviewPlan

# Interface: MultiviewPlan

Defined in: [src/core/render/multiview-plan.ts:274](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L274)

组级计划。

## Properties

### checks

> **checks**: [`MultiviewChecks`](MultiviewChecks.md)

Defined in: [src/core/render/multiview-plan.ts:309](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L309)

***

### clearPolicy

> **clearPolicy**: [`MultiviewClearPolicy`](MultiviewClearPolicy.md)

Defined in: [src/core/render/multiview-plan.ts:308](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L308)

***

### colorScope

> **colorScope**: [`COLOR_SCOPE`](../enumerations/COLOR_SCOPE.md)

Defined in: [src/core/render/multiview-plan.ts:283](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L283)

实际生效的颜色作用域：共享 → GROUP，否则 VIEW。

***

### fallbackReason

> **fallbackReason**: [`SHARE_FALLBACK_REASON`](../enumerations/SHARE_FALLBACK_REASON.md)

Defined in: [src/core/render/multiview-plan.ts:287](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L287)

未共享的原因；已共享时为 `NONE`。

***

### hdrFormat

> **hdrFormat**: `string`

Defined in: [src/core/render/multiview-plan.ts:307](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L307)

共享目标格式；未共享时仍保留请求格式，便于排查。

***

### participantIds

> **participantIds**: `string`[]

Defined in: [src/core/render/multiview-plan.ts:289](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L289)

共享参与者（视口 id，按 index 排序）。

***

### presentAfterViewportId

> **presentAfterViewportId**: `string` \| `null`

Defined in: [src/core/render/multiview-plan.ts:301](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L301)

组级输出的执行时机：该视口提交之后执行一次。

为组内**最后一个参与者**，保证与前序绘制顺序一致。

***

### presentOwnerId

> **presentOwnerId**: `string` \| `null`

Defined in: [src/core/render/multiview-plan.ts:295](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L295)

承担最终输出的视口（提供 exposure/tonemap/目标等参数）。

实际执行时机由 `presentAfterViewportId` 决定，由组级 Presenter 统一执行。

***

### requestedColorScope

> **requestedColorScope**: [`COLOR_SCOPE`](../enumerations/COLOR_SCOPE.md)

Defined in: [src/core/render/multiview-plan.ts:281](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L281)

请求的颜色作用域。

***

### resourceMode

> **resourceMode**: [`MULTIVIEW_RESOURCE_MODE`](../enumerations/MULTIVIEW_RESOURCE_MODE.md)

Defined in: [src/core/render/multiview-plan.ts:275](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L275)

***

### shared

> **shared**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:285](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L285)

是否启用共享 HDR 场景目标。

***

### sharedColor

> **sharedColor**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:277](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L277)

请求的颜色共享意图（默认 true）。

***

### sharedDepth

> **sharedDepth**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:279](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L279)

请求的深度共享意图（默认 true）。

***

### targetHeight

> **targetHeight**: `number`

Defined in: [src/core/render/multiview-plan.ts:305](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L305)

共享目标高度；未共享时为 0。

***

### targetWidth

> **targetWidth**: `number`

Defined in: [src/core/render/multiview-plan.ts:303](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L303)

共享目标宽度；未共享时为 0。

***

### views

> **views**: [`RenderViewPlan`](RenderViewPlan.md)[]

Defined in: [src/core/render/multiview-plan.ts:310](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L310)
