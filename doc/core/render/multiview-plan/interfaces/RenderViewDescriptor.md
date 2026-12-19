[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / RenderViewDescriptor

# Interface: RenderViewDescriptor

Defined in: [src/core/render/multiview-plan.ts:162](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L162)

计划器输入：一个 RenderView 的最小描述。

## Properties

### colorManagement

> **colorManagement**: [`ResolvedColorManagementConfig`](../../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/core/render/multiview-plan.ts:171](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L171)

已解析的颜色配置（Engine 默认 + 视口覆盖 + HDR 回退）。
必须传入**已回退**的配置：设备不支持 HDR 时不应再传 `HDR`。

***

### enabled

> **enabled**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:166](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L166)

***

### hasOutputTarget

> **hasOutputTarget**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:173](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L173)

***

### hasPostProcess

> **hasPostProcess**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:174](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L174)

***

### hasRenderTarget

> **hasRenderTarget**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:172](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L172)

***

### id

> **id**: `string`

Defined in: [src/core/render/multiview-plan.ts:163](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L163)

***

### index

> **index**: `number`

Defined in: [src/core/render/multiview-plan.ts:165](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L165)

***

### name

> **name**: `string`

Defined in: [src/core/render/multiview-plan.ts:164](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L164)

***

### renderTargetColorSpace?

> `optional` **renderTargetColorSpace?**: [`COLOR_SPACE`](../../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/core/render/multiview-plan.ts:176](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L176)

`renderTarget` 的颜色空间；无 RT 时忽略。
