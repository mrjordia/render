[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/color-space](../README.md) / resolveColorSpace

# Function: resolveColorSpace()

> **resolveColorSpace**(`value?`): [`COLOR_SPACE`](../enumerations/COLOR_SPACE.md)

Defined in: [src/color/color-space.ts:34](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/color-space.ts#L34)

解析非空 colorSpace；省略（`null` / `undefined`）时按线性处理（数据纹理 / 未知来源）。

## Parameters

### value?

[`COLOR_SPACE`](../enumerations/COLOR_SPACE.md) \| `null`

颜色空间（可选）

## Returns

[`COLOR_SPACE`](../enumerations/COLOR_SPACE.md)

解析后的颜色空间（默认 `LINEAR_SRGB`）
