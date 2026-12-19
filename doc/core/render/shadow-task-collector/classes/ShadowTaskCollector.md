[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/shadow-task-collector](../README.md) / ShadowTaskCollector

# Class: ShadowTaskCollector

Defined in: [src/core/render/shadow-task-collector.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L64)

阴影任务收集器：跨视口收集、编译与去重阴影任务（按视口隔离，避免重复渲染）。

## Constructors

### Constructor

> **new ShadowTaskCollector**(): `ShadowTaskCollector`

#### Returns

`ShadowTaskCollector`

## Methods

### add()

> `static` **add**(`task`): `void`

Defined in: [src/core/render/shadow-task-collector.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L71)

#### Parameters

##### task

[`ShadowTask`](../interfaces/ShadowTask.md)

#### Returns

`void`

***

### beginFrame()

> `static` **beginFrame**(): `void`

Defined in: [src/core/render/shadow-task-collector.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L67)

#### Returns

`void`

***

### compileAll()

> `static` **compileAll**(`queue`, `viewportId?`): `void`

Defined in: [src/core/render/shadow-task-collector.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L91)

把阴影任务编译进命令队列。

#### Parameters

##### queue

[`RenderCommandQueue`](../../render-command-queue/classes/RenderCommandQueue.md)

##### viewportId?

`string`

传入时只编译该视口的任务（多视口正确性依赖此过滤）

#### Returns

`void`

***

### endFrame()

> `static` **endFrame**(): `void`

Defined in: [src/core/render/shadow-task-collector.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L137)

#### Returns

`void`

***

### hasTasks()

> `static` **hasTasks**(`viewportId?`): `boolean`

Defined in: [src/core/render/shadow-task-collector.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L82)

是否收集到任务；传入 viewportId 时只统计该视口的任务

#### Parameters

##### viewportId?

`string`

#### Returns

`boolean`
