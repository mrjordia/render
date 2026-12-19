[**luli.js API文档**](../../README.md)

***

[luli.js API文档](../../modules.md) / [layer](../README.md) / layerIndexOf

# Function: layerIndexOf()

> **layerIndexOf**(`mask`): `number`

Defined in: [src/layer.ts:112](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/layer.ts#L112)

提取单层掩码对应的层索引。

## Parameters

### mask

`number`

待解析的掩码

## Returns

`number`

单层掩码的索引；空掩码或多层掩码返回 `-1`

## Remarks

掩码为空或包含多位时返回 `-1`；需要读取多位掩码时请直接使用 `layerMask`。
