[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / MultiviewPlanInput

# Interface: MultiviewPlanInput

Defined in: [src/core/render/multiview-plan.ts:180](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L180)

计划器输入。

## Properties

### colorScope?

> `optional` **colorScope?**: [`COLOR_SCOPE`](../enumerations/COLOR_SCOPE.md)

Defined in: [src/core/render/multiview-plan.ts:205](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L205)

颜色作用域策略；默认 `auto`。

- `auto`：共享时组级，否则视图级；
- `group`：要求组级统一（不一致则退出共享并给出结构化原因）；
- `view`：颜色按视图独立 → 直接不共享（原因 `color-scope-view`）。

***

### hdrSupported

> **hdrSupported**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:183](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L183)

设备是否支持 HDR 场景目标。

***

### pixelHeight

> **pixelHeight**: `number`

Defined in: [src/core/render/multiview-plan.ts:187](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L187)

Canvas 像素高（共享目标尺寸）。

***

### pixelWidth

> **pixelWidth**: `number`

Defined in: [src/core/render/multiview-plan.ts:185](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L185)

Canvas 像素宽（共享目标尺寸）。

***

### resourceMode?

> `optional` **resourceMode?**: [`MULTIVIEW_RESOURCE_MODE`](../enumerations/MULTIVIEW_RESOURCE_MODE.md)

Defined in: [src/core/render/multiview-plan.ts:189](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L189)

组级资源策略；默认 `AUTO`。

***

### sharedColor?

> `optional` **sharedColor?**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:195](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L195)

组级颜色共享意图；默认 `true`。
首期只支持与 `sharedDepth` 同时为 `true`；否则给出
`PARTIAL_SHARE_UNSUPPORTED` 并回退全私有。

***

### sharedDepth?

> `optional` **sharedDepth?**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:197](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L197)

组级深度共享意图；默认 `true`。语义同 `sharedColor`。

***

### views

> **views**: [`RenderViewDescriptor`](RenderViewDescriptor.md)[]

Defined in: [src/core/render/multiview-plan.ts:181](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L181)
