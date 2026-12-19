[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/shadow-task-collector](../README.md) / ShadowTask

# Interface: ShadowTask

Defined in: [src/core/render/shadow-task-collector.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L42)

阴影任务（单个投射灯光的一次阴影渲染任务）。

## Properties

### arraySliceIndex

> **arraySliceIndex**: `number`

Defined in: [src/core/render/shadow-task-collector.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L44)

***

### bindGroup

> **bindGroup**: `GPUBindGroup`

Defined in: [src/core/render/shadow-task-collector.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L50)

***

### casters

> **casters**: [`ShadowCasterItem`](ShadowCasterItem.md)[]

Defined in: [src/core/render/shadow-task-collector.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L51)

***

### depthView

> **depthView**: `GPUTextureView`

Defined in: [src/core/render/shadow-task-collector.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L48)

***

### light

> **light**: [`AbstractLightComponent`](../../../../light/abstract-light-component/classes/AbstractLightComponent.md)

Defined in: [src/core/render/shadow-task-collector.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L43)

***

### pipeline

> **pipeline**: `GPURenderPipeline`

Defined in: [src/core/render/shadow-task-collector.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L49)

***

### shadowBias

> **shadowBias**: `number`

Defined in: [src/core/render/shadow-task-collector.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L47)

***

### shadowMapSize

> **shadowMapSize**: `number`

Defined in: [src/core/render/shadow-task-collector.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L46)

***

### shadowViewProj

> **shadowViewProj**: [`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/render/shadow-task-collector.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L45)

***

### viewportId?

> `optional` **viewportId?**: `string`

Defined in: [src/core/render/shadow-task-collector.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L57)

归属的 Viewport id。
多视口场景下阴影任务必须按视口隔离：每个视口有独立的 LightSystem
（独立阴影图与 bindGroup），互相复用会写错纹理并重复提交。
