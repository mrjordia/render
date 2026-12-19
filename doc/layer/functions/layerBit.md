[**luli.js API文档**](../../README.md)

***

[luli.js API文档](../../modules.md) / [layer](../README.md) / layerBit

# Function: layerBit()

> **layerBit**(`index`): `number`

Defined in: [src/layer.ts:53](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/layer.ts#L53)

把层索引转换为单层掩码。

## Parameters

### index

`number`

层索引（`0 ~ 31`）

## Returns

`number`

单层掩码；非法索引返回 `0`

## Remarks

结果按 32 位无符号归一化，因此第 31 层返回 `2147483648` 而不是负数。
索引非法时返回 [LAYER\_NONE](../variables/LAYER_NONE.md)。
