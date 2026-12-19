[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/update-dispatch](../README.md) / UpdateDispatchUnit

# Interface: UpdateDispatchUnit

Defined in: [src/core/hook/update-dispatch.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/update-dispatch.ts#L8)

更新派发单元：一个系统或一个钩子。

## Properties

### hook?

> `readonly` `optional` **hook?**: [`HookEntryView`](../../hook-registry/interfaces/HookEntryView.md)

Defined in: [src/core/hook/update-dispatch.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/update-dispatch.ts#L18)

钩子单元；系统单元为 `undefined`。

***

### kind

> `readonly` **kind**: `0` \| `1`

Defined in: [src/core/hook/update-dispatch.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/update-dispatch.ts#L12)

单元类型：`0` 为系统，`1` 为钩子。

***

### priority

> `readonly` **priority**: `number`

Defined in: [src/core/hook/update-dispatch.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/update-dispatch.ts#L10)

排序优先级；钩子取 `order`，系统取 `SYSTEM_PRIORITY`。

***

### seq

> `readonly` **seq**: `number`

Defined in: [src/core/hook/update-dispatch.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/update-dispatch.ts#L14)

同类型同优先级下的注册序号。

***

### system?

> `readonly` `optional` **system?**: [`AbstractSystem`](../../../system/abstract-system/classes/AbstractSystem.md)

Defined in: [src/core/hook/update-dispatch.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/update-dispatch.ts#L16)

系统单元；钩子单元为 `undefined`。
