[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [color/color-space](../README.md) / linearToSrgb

# Function: linearToSrgb()

> **linearToSrgb**(`value`): `number`

Defined in: [src/color/color-space.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-space.ts#L60)

线性 sRGB 分量转 sRGB（`0..1`）。

## Parameters

### value

`number`

线性分量（钳制到 `[0,1]`；非有限值按 0 处理）

## Returns

`number`

sRGB 分量（`[0,1]`）
