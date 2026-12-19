[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-config](../README.md) / MultiviewConfig

# Interface: MultiviewConfig

Defined in: [src/core/render/multiview-config.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-config.ts#L10)

多视口资源策略（组级配置）。

把「颜色/深度是否共享」从隐式推导提升为**显式策略**，
同时为后续「部分共享（颜色独立 + 深度共享）」预留字段。

## Properties

### colorScope

> **colorScope**: [`COLOR_SCOPE`](../../multiview-plan/enumerations/COLOR_SCOPE.md)

Defined in: [src/core/render/multiview-config.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-config.ts#L40)

颜色作用域（契约 C6）。

- `auto`（默认）：共享成立时组级，否则视图级；
- `group`：要求组级统一输出参数，不一致则退出共享；
- `view`：颜色按视图独立 → 不共享场景目标（原因 `color-scope-view`）。

***

### resourceMode

> **resourceMode**: [`MULTIVIEW_RESOURCE_MODE`](../../multiview-plan/enumerations/MULTIVIEW_RESOURCE_MODE.md)

Defined in: [src/core/render/multiview-config.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-config.ts#L17)

共享策略：
- `AUTO`（默认）：按条件自动推导；
- `SHARED`：请求共享；条件不满足时回退私有并记录原因 / 告警一次；
- `PRIVATE`：强制每视口独立目标。

***

### sharedColor

> **sharedColor**: `boolean`

Defined in: [src/core/render/multiview-config.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-config.ts#L24)

是否共享颜色目标。

首期只支持「颜色 + 深度同时共享」或「同时不共享」；
设为 `false` 会退化为全私有，并记录 `PARTIAL_SHARE_UNSUPPORTED`。

***

### sharedDepth

> **sharedDepth**: `boolean`

Defined in: [src/core/render/multiview-config.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-config.ts#L30)

是否共享深度目标。

语义同 `sharedColor`；首期不支持颜色/深度分离的共享组合。

***

### warnOnFallback

> **warnOnFallback**: `boolean`

Defined in: [src/core/render/multiview-config.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-config.ts#L32)

显式请求共享但条件不满足时是否输出一次告警；默认 true。
