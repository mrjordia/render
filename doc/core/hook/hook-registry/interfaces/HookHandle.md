[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-registry](../README.md) / HookHandle

# Interface: HookHandle

Defined in: [src/core/hook/hook-registry.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L88)

钩子句柄：注册后返回，用于运行时开关与注销。

## Extended by

- [`HookEntryView`](HookEntryView.md)

## Properties

### enabled

> **enabled**: `boolean`

Defined in: [src/core/hook/hook-registry.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L98)

启用状态；置为 `false` 后跳过派发，但保留注册。

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/hook/hook-registry.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L90)

唯一标识。

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/hook/hook-registry.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L92)

名称。

***

### order

> `readonly` **order**: `number`

Defined in: [src/core/hook/hook-registry.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L96)

相位内执行顺序。

***

### phase

> `readonly` **phase**: [`HOOK_PHASE`](../../hook-phase/enumerations/HOOK_PHASE.md)

Defined in: [src/core/hook/hook-registry.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L94)

派发相位。

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [src/core/hook/hook-registry.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L100)

注销钩子；重复调用无副作用。

#### Returns

`void`
