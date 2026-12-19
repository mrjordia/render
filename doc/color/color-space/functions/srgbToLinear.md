[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/color-space](../README.md) / srgbToLinear

# Function: srgbToLinear()

> **srgbToLinear**(`value`): `number`

Defined in: [src/color/color-space.ts:44](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/color-space.ts#L44)

sRGB 分量（`0..1`）转线性 sRGB。

## Parameters

### value

`number`

sRGB 分量（钳制到 `[0,1]`；非有限值按 0 处理）

## Returns

`number`

线性分量（`[0,1]`）
