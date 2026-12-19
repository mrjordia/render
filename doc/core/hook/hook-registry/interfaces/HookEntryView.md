[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-registry](../README.md) / HookEntryView

# Interface: HookEntryView

Defined in: [src/core/hook/hook-registry.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L111)

钩子注册项视图：在 [HookHandle](HookHandle.md) 基础上暴露注册序号、注销状态与回调。

## Remarks

由 [HookRegistry.entries](../classes/HookRegistry.md#entries) 提供，供宿主把钩子与自有更新单元合并派发；
打开、注销仍通过句柄完成，不要直接修改视图字段。

## Extends

- [`HookHandle`](HookHandle.md)

## Properties

### callback

> `readonly` **callback**: (`context`) => `void`

Defined in: [src/core/hook/hook-registry.ts:117](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L117)

回调。

#### Parameters

##### context

[`HookContext`](../../hook-context/interfaces/HookContext.md)

#### Returns

`void`

***

### disposed

> `readonly` **disposed**: `boolean`

Defined in: [src/core/hook/hook-registry.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L115)

是否已注销；为 `true` 时不应再执行。

***

### enabled

> **enabled**: `boolean`

Defined in: [src/core/hook/hook-registry.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L98)

启用状态；置为 `false` 后跳过派发，但保留注册。

#### Inherited from

[`HookHandle`](HookHandle.md).[`enabled`](HookHandle.md#enabled)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/hook/hook-registry.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L90)

唯一标识。

#### Inherited from

[`HookHandle`](HookHandle.md).[`id`](HookHandle.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/hook/hook-registry.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L92)

名称。

#### Inherited from

[`HookHandle`](HookHandle.md).[`name`](HookHandle.md#name)

***

### order

> `readonly` **order**: `number`

Defined in: [src/core/hook/hook-registry.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L96)

相位内执行顺序。

#### Inherited from

[`HookHandle`](HookHandle.md).[`order`](HookHandle.md#order)

***

### phase

> `readonly` **phase**: [`HOOK_PHASE`](../../hook-phase/enumerations/HOOK_PHASE.md)

Defined in: [src/core/hook/hook-registry.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L94)

派发相位。

#### Inherited from

[`HookHandle`](HookHandle.md).[`phase`](HookHandle.md#phase)

***

### seq

> `readonly` **seq**: `number`

Defined in: [src/core/hook/hook-registry.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L113)

注册序号；`order` 相同时的相对次序。

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [src/core/hook/hook-registry.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L100)

注销钩子；重复调用无副作用。

#### Returns

`void`

#### Inherited from

[`HookHandle`](HookHandle.md).[`dispose`](HookHandle.md#dispose)
