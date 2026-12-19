[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/uniform-arena](../README.md) / UniformSlot

# Interface: UniformSlot

Defined in: [src/core/render/uniform-arena.ts:31](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/uniform-arena.ts#L31)

分配到的 uniform 槽位。

## Properties

### data

> **data**: `Float32Array`

Defined in: [src/core/render/uniform-arena.ts:35](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/uniform-arena.ts#L35)

该槽的 CPU 视图，长度 = `structFloats`。

***

### fallback

> **fallback**: `boolean`

Defined in: [src/core/render/uniform-arena.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/uniform-arena.ts#L42)

是否为「溢出兜底」槽位。

`arena` 不扩容（扩容会重建 buffer 使上一帧 bind group 失效），
因此 `fallback === true` 时调用方需为该 Pass 单独创建一次性 buffer。

***

### offset

> **offset**: `number`

Defined in: [src/core/render/uniform-arena.ts:33](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/uniform-arena.ts#L33)

本帧内的绝对字节偏移（可直接作为 dynamic offset）；溢出兜底时为 `-1`。
