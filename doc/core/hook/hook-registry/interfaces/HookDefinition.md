[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-registry](../README.md) / HookDefinition

# Interface: HookDefinition

Defined in: [src/core/hook/hook-registry.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L65)

钩子定义：一次注册所需的完整声明，用于跨注册表重放。

## Remarks

由 [HookRegistry.definitions](../classes/HookRegistry.md#definitions) 导出，设备丢失重建时自动重放到新视口 / 新引擎。
回调应通过 [HookContext](../../hook-context/interfaces/HookContext.md) 访问引擎、视口与场景，不要捕获注册时的实例引用——
设备恢复会重建这些实例。

## Properties

### dedupe

> `readonly` **dedupe**: [`HookDedupeMode`](../type-aliases/HookDedupeMode.md)

Defined in: [src/core/hook/hook-registry.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L75)

去重模式。

***

### enabled

> `readonly` **enabled**: `boolean`

Defined in: [src/core/hook/hook-registry.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L73)

启用状态。

***

### maxConsecutiveErrors

> `readonly` **maxConsecutiveErrors**: `number`

Defined in: [src/core/hook/hook-registry.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L77)

连续失败自动禁用阈值；`<= 0` 表示不自动禁用。

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/hook/hook-registry.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L71)

名称。

***

### order

> `readonly` **order**: `number`

Defined in: [src/core/hook/hook-registry.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L69)

相位内执行顺序。

***

### phase

> `readonly` **phase**: [`HOOK_PHASE`](../../hook-phase/enumerations/HOOK_PHASE.md)

Defined in: [src/core/hook/hook-registry.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L67)

派发相位。

***

### slowThresholdMs

> `readonly` **slowThresholdMs**: `number`

Defined in: [src/core/hook/hook-registry.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L79)

慢钩子告警阈值（毫秒）；`0` 表示关闭。

***

### update

> `readonly` **update**: (`context`) => `void`

Defined in: [src/core/hook/hook-registry.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L81)

每次派发调用的回调。

#### Parameters

##### context

[`HookContext`](../../hook-context/interfaces/HookContext.md)

#### Returns

`void`
