[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/uniform-arena](../README.md) / UniformSlot

# Interface: UniformSlot

Defined in: [src/core/render/uniform-arena.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L31)

分配到的 uniform 槽位。

## Properties

### data

> **data**: `Float32Array`

Defined in: [src/core/render/uniform-arena.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L35)

该槽的 CPU 视图，长度 = `structFloats`。

***

### fallback

> **fallback**: `boolean`

Defined in: [src/core/render/uniform-arena.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L42)

是否为「溢出兜底」槽位。

`arena` 不扩容（扩容会重建 buffer 使上一帧 bind group 失效），
因此 `fallback === true` 时调用方需为该 Pass 单独创建一次性 buffer。

***

### offset

> **offset**: `number`

Defined in: [src/core/render/uniform-arena.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L33)

本帧内的绝对字节偏移（可直接作为 dynamic offset）；溢出兜底时为 `-1`。
