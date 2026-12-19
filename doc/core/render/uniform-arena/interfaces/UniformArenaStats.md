[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/uniform-arena](../README.md) / UniformArenaStats

# Interface: UniformArenaStats

Defined in: [src/core/render/uniform-arena.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L46)

统计快照。

## Properties

### capacityBytes

> **capacityBytes**: `number`

Defined in: [src/core/render/uniform-arena.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L62)

环形总容量字节。

***

### flushCount

> **flushCount**: `number`

Defined in: [src/core/render/uniform-arena.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L68)

累计 flush 次数。

***

### frameNumber

> **frameNumber**: `number`

Defined in: [src/core/render/uniform-arena.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L48)

累计帧数（每次 `beginFrame` +1）。

***

### lastFlushBytes

> **lastFlushBytes**: `number`

Defined in: [src/core/render/uniform-arena.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L70)

最近一次 flush 上传字节数。

***

### overflowSlots

> **overflowSlots**: `number`

Defined in: [src/core/render/uniform-arena.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L66)

累计溢出槽位数。

***

### ringIndex

> **ringIndex**: `number`

Defined in: [src/core/render/uniform-arena.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L50)

当前环形索引（`0 .. frames-1`）。

***

### slotsPerFrame

> **slotsPerFrame**: `number`

Defined in: [src/core/render/uniform-arena.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L54)

每帧槽位上限。

***

### slotsTotal

> **slotsTotal**: `number`

Defined in: [src/core/render/uniform-arena.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L56)

环形总槽位数（`slotsPerFrame * frames`）。

***

### slotsUsed

> **slotsUsed**: `number`

Defined in: [src/core/render/uniform-arena.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L52)

本帧已分配槽位数。

***

### strideBytes

> **strideBytes**: `number`

Defined in: [src/core/render/uniform-arena.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L58)

单槽字节数（stride）。

***

### structFloats

> **structFloats**: `number`

Defined in: [src/core/render/uniform-arena.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L60)

每个槽可写 float 数。

***

### usedBytes

> **usedBytes**: `number`

Defined in: [src/core/render/uniform-arena.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L64)

本帧已用字节（含对齐填充）。
