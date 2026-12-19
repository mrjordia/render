[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [layer](../README.md) / layerBit

# Function: layerBit()

> **layerBit**(`index`): `number`

Defined in: [src/layer.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/layer.ts#L53)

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
