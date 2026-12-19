[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/texture-options](../README.md) / calcMaxMipLevel

# Function: calcMaxMipLevel()

> **calcMaxMipLevel**(`width`, `height`): `number`

Defined in: [src/texture/texture-options.ts:44](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L44)

根据宽高计算最大 mip 层级数（`floor(log2(max(width, height))) + 1`）。

## Parameters

### width

`number`

宽度（像素）

### height

`number`

高度（像素）

## Returns

`number`

最大 mip 层级数
