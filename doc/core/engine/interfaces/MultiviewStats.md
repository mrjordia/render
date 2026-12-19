[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/engine](../README.md) / MultiviewStats

# Interface: MultiviewStats

Defined in: [src/core/engine.ts:172](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L172)

多视口诊断统计。

汇总「组状态 + 计划结果 + 计划器缓存 + 显存估算」，
用于调试面板、日志与性能基线。

## Properties

### colorBytes

> **colorBytes**: `number`

Defined in: [src/core/engine.ts:192](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L192)

颜色附件显存估算（字节，含 MSAA）。

***

### colorScope

> **colorScope**: [`COLOR_SCOPE`](../../render/multiview-plan/enumerations/COLOR_SCOPE.md)

Defined in: [src/core/engine.ts:180](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L180)

实际生效的颜色作用域。

***

### depthBytes

> **depthBytes**: `number`

Defined in: [src/core/engine.ts:194](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L194)

深度附件显存估算（字节，含 MSAA）。

***

### fallbackReason

> **fallbackReason**: [`SHARE_FALLBACK_REASON`](../../render/multiview-plan/enumerations/SHARE_FALLBACK_REASON.md)

Defined in: [src/core/engine.ts:178](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L178)

未共享的原因；已共享为 `none`。

***

### groupId

> **groupId**: `string`

Defined in: [src/core/engine.ts:174](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L174)

Canvas 组 id（`sharedGroupId`）。

***

### participantCount

> **participantCount**: `number`

Defined in: [src/core/engine.ts:184](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L184)

共享参与者数量。

***

### plannerCacheHits

> **plannerCacheHits**: `number`

Defined in: [src/core/engine.ts:200](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L200)

计划器累计命中缓存（跳过重算）的帧数。

***

### plannerRuns

> **plannerRuns**: `number`

Defined in: [src/core/engine.ts:198](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L198)

计划器累计执行次数。

***

### presentAfterViewportId

> **presentAfterViewportId**: `string` \| `null`

Defined in: [src/core/engine.ts:188](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L188)

组级输出的执行时机。

***

### presentedThisFrame

> **presentedThisFrame**: `boolean`

Defined in: [src/core/engine.ts:202](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L202)

本帧是否执行了组级输出。

***

### presentOwnerId

> **presentOwnerId**: `string` \| `null`

Defined in: [src/core/engine.ts:186](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L186)

提供输出参数的视口。

***

### requestedColorScope

> **requestedColorScope**: [`COLOR_SCOPE`](../../render/multiview-plan/enumerations/COLOR_SCOPE.md)

Defined in: [src/core/engine.ts:182](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L182)

请求的颜色作用域。

***

### revision

> **revision**: `number`

Defined in: [src/core/engine.ts:190](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L190)

共享目标创建/重建次数。

***

### shared

> **shared**: `boolean`

Defined in: [src/core/engine.ts:176](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L176)

当前是否持有共享场景目标。

***

### totalBytes

> **totalBytes**: `number`

Defined in: [src/core/engine.ts:196](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L196)

合计显存估算（字节）。
