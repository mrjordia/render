[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / MultiviewChecks

# Interface: MultiviewChecks

Defined in: [src/core/render/multiview-plan.ts:253](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L253)

共享判定的逐项结果（诊断）。

## Properties

### allViewsCanShare

> **allViewsCanShare**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:258](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L258)

所有 Canvas 输出视口都满足共享条件。

***

### blockers

> **blockers**: [`ShareBlocker`](ShareBlocker.md)[]

Defined in: [src/core/render/multiview-plan.ts:264](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L264)

阻塞共享的视口与原因（空数组表示无阻塞）。

***

### canvasViewCount

> **canvasViewCount**: `number`

Defined in: [src/core/render/multiview-plan.ts:255](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L255)

Canvas 输出视口数量。

***

### hdrSupported

> **hdrSupported**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:256](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L256)

***

### outputConfigConsistent

> **outputConfigConsistent**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:260](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L260)

所有 Canvas 输出视口的输出参数一致。

***

### outputConfigMismatches

> **outputConfigMismatches**: [`OutputConfigMismatch`](OutputConfigMismatch.md)[]

Defined in: [src/core/render/multiview-plan.ts:270](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L270)

输出参数不一致的结构化明细（空表示全部一致）。

***

### partialShareRequested

> **partialShareRequested**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:268](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L268)

是否请求了颜色/深度分离的部分共享（首期不支持）。

***

### policyRequestedShared

> **policyRequestedShared**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:266](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L266)

是否显式请求了共享（`resourceMode === SHARED`）。

***

### targetSizeValid

> **targetSizeValid**: `boolean`

Defined in: [src/core/render/multiview-plan.ts:262](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L262)

Canvas 尺寸有效。
