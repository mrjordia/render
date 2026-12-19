[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [util/stats](../README.md) / Stats

# Class: Stats

Defined in: [src/util/stats.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L22)

通用统计容器：按字符串键累计「帧值 / 总值 / 均值」。

## Remarks

键的语义由使用方模块负责，本文件不感知任何业务指标。
所有写入方法在统计关闭（[Stats.active](#active)）时会直接跳过，生产环境可零成本关闭。

## Accessors

### enabled

#### Get Signature

> **get** `static` **enabled**(): `boolean`

Defined in: [src/util/stats.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L38)

当前是否启用统计；调用方可据此跳过昂贵的统计计算

##### Returns

`boolean`

## Methods

### active()

> `static` **active**(`bool`): `void`

Defined in: [src/util/stats.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L33)

开启/关闭统计；关闭后所有 `record` / `accumulate` 调用直接返回，便于生产环境零成本关闭。

#### Parameters

##### bool

`boolean`

#### Returns

`void`

***

### flushFrame()

> `static` **flushFrame**(): `void`

Defined in: [src/util/stats.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L111)

清零所有「当前帧」计数；通常在每帧开始时调用。

#### Returns

`void`

***

### flushTotal()

> `static` **flushTotal**(): `void`

Defined in: [src/util/stats.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L119)

清零所有「累计」计数与帧计数；通常在停止统计或重置基线时调用。

#### Returns

`void`

***

### frameAccumulate()

> `static` **frameAccumulate**\<`K`\>(`type`, `value?`): `void`

Defined in: [src/util/stats.ts:93](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L93)

累加「当前帧」计数，用于统计每帧事件量（如每帧 draw call 数）。

#### Type Parameters

##### K

`K` *extends* `string` = `string`

#### Parameters

##### type

`K`

统计键

##### value?

`number` = `1`

增量，默认 1

#### Returns

`void`

***

### get()

> `static` **get**\<`K`\>(`type`): `string` \| `number`

Defined in: [src/util/stats.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L47)

读取最近一次 [Stats.record](#record) 写入的值。

#### Type Parameters

##### K

`K` *extends* `string` = `string`

#### Parameters

##### type

`K`

统计键

#### Returns

`string` \| `number`

记录值；从未记录时返回 0

***

### getAverage()

> `static` **getAverage**\<`K`\>(`type`): `number`

Defined in: [src/util/stats.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L74)

读取「平均每帧」值（总值 / 累计帧数）。

#### Type Parameters

##### K

`K` *extends* `string` = `string`

#### Parameters

##### type

`K`

统计键

#### Returns

`number`

平均值；无数据时返回 0

***

### getFrame()

> `static` **getFrame**\<`K`\>(`type`): `number`

Defined in: [src/util/stats.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L56)

读取「当前帧」累加值（[Stats.flushFrame](#flushframe) 后清零）。

#### Type Parameters

##### K

`K` *extends* `string` = `string`

#### Parameters

##### type

`K`

统计键

#### Returns

`number`

本帧累加值；未累加时返回 0

***

### getTotal()

> `static` **getTotal**\<`K`\>(`type`): `number`

Defined in: [src/util/stats.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L65)

读取「累计」总值（[Stats.flushTotal](#flushtotal) 后清零）。

#### Type Parameters

##### K

`K` *extends* `string` = `string`

#### Parameters

##### type

`K`

统计键

#### Returns

`number`

累计值；未累加时返回 0

***

### record()

> `static` **record**\<`K`\>(`type`, `info`): `void`

Defined in: [src/util/stats.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L83)

直接记录一个「快照」值（覆盖式），用于记录瞬时量（如当前 FPS、当前对象数）。

#### Type Parameters

##### K

`K` *extends* `string` = `string`

#### Parameters

##### type

`K`

统计键

##### info

`string` \| `number`

记录值

#### Returns

`void`

***

### totalAccumulate()

> `static` **totalAccumulate**\<`K`\>(`type`, `value?`): `void`

Defined in: [src/util/stats.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/stats.ts#L103)

累加「累计」总量，并更新平均值与帧计数。

#### Type Parameters

##### K

`K` *extends* `string` = `string`

#### Parameters

##### type

`K`

统计键

##### value?

`number` = `1`

增量，默认 1

#### Returns

`void`
