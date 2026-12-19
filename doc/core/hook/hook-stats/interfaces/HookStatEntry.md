[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-stats](../README.md) / HookStatEntry

# Interface: HookStatEntry

Defined in: [src/core/hook/hook-stats.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L23)

单个钩子的运行统计。

## Remarks

计数始终维护，不依赖 `Stats.active`；仅执行耗时在统计开启或设置了慢钩子阈值时测量。

## Properties

### disposed

> `readonly` **disposed**: `boolean`

Defined in: [src/core/hook/hook-stats.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L35)

是否已注销。

***

### enabled

> `readonly` **enabled**: `boolean`

Defined in: [src/core/hook/hook-stats.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L33)

是否启用。

***

### errors

> `readonly` **errors**: `number`

Defined in: [src/core/hook/hook-stats.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L39)

累计抛错次数。

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/hook/hook-stats.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L25)

唯一标识。

***

### lastMs

> `readonly` **lastMs**: `number`

Defined in: [src/core/hook/hook-stats.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L43)

最近一次执行耗时（毫秒）。

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/hook/hook-stats.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L27)

名称。

***

### order

> `readonly` **order**: `number`

Defined in: [src/core/hook/hook-stats.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L31)

相位内执行顺序。

***

### phase

> `readonly` **phase**: [`HOOK_PHASE`](../../hook-phase/enumerations/HOOK_PHASE.md)

Defined in: [src/core/hook/hook-stats.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L29)

派发相位。

***

### runs

> `readonly` **runs**: `number`

Defined in: [src/core/hook/hook-stats.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L37)

累计成功执行次数。

***

### skipped

> `readonly` **skipped**: `number`

Defined in: [src/core/hook/hook-stats.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L41)

累计跳过次数（未启用或本帧已被去重）。

***

### totalMs

> `readonly` **totalMs**: `number`

Defined in: [src/core/hook/hook-stats.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-stats.ts#L45)

累计执行耗时（毫秒）。
