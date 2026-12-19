[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-registry](../README.md) / HookOptions

# Interface: HookOptions

Defined in: [src/core/hook/hook-registry.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L27)

钩子注册选项。

## Properties

### dedupe?

> `optional` **dedupe?**: [`HookDedupeMode`](../type-aliases/HookDedupeMode.md)

Defined in: [src/core/hook/hook-registry.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L41)

去重模式，默认 `none`。

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/core/hook/hook-registry.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L39)

初始启用状态，默认 `true`。

***

### maxConsecutiveErrors?

> `optional` **maxConsecutiveErrors?**: `number`

Defined in: [src/core/hook/hook-registry.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L46)

连续失败多少次后自动禁用，默认 `3`；`<= 0` 表示不自动禁用。
通过句柄重新启用会把连续失败计数清零。

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/hook/hook-registry.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L37)

名称，用于日志、诊断与场景级去重；默认 `Hook`。

***

### order?

> `optional` **order?**: `number`

Defined in: [src/core/hook/hook-registry.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L35)

相位内执行顺序（升序）。

省略或传入非有限数时按 `0` 处理并告警；取值相同时按注册先后执行。

***

### phase

> **phase**: [`HOOK_PHASE`](../../hook-phase/enumerations/HOOK_PHASE.md)

Defined in: [src/core/hook/hook-registry.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L29)

派发相位。

***

### slowThresholdMs?

> `optional` **slowThresholdMs?**: `number`

Defined in: [src/core/hook/hook-registry.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L51)

慢钩子告警阈值（毫秒），默认 `0`（关闭）。
超过阈值时告警一次，不会每帧刷屏。

***

### update

> **update**: (`context`) => `void`

Defined in: [src/core/hook/hook-registry.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L53)

每次派发调用的回调。

#### Parameters

##### context

[`HookContext`](../../hook-context/interfaces/HookContext.md)

#### Returns

`void`
