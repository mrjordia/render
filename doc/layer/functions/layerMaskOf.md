[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [layer](../README.md) / layerMaskOf

# Function: layerMaskOf()

> **layerMaskOf**(...`indices`): `number`

Defined in: [src/layer.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/layer.ts#L67)

把若干层索引合并为一个掩码。

## Parameters

### indices

...`number`[]

层索引列表

## Returns

`number`

合并后的 32 位掩码

## Remarks

重复索引与非法索引会被忽略；不传参数时返回 [LAYER\_NONE](../variables/LAYER_NONE.md)。
