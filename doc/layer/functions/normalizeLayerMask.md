[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [layer](../README.md) / normalizeLayerMask

# Function: normalizeLayerMask()

> **normalizeLayerMask**(`value`): `number`

Defined in: [src/layer.ts:129](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/layer.ts#L129)

把任意数值归一化为 32 位无符号掩码。

## Parameters

### value

`number`

原始掩码值

## Returns

`number`

归一化后的 32 位无符号掩码

## Remarks

非有限数值返回 [LAYER\_NONE](../variables/LAYER_NONE.md)；负数与超过 32 位的值按位截断，
与 JavaScript 位运算符的 32 位语义保持一致。
