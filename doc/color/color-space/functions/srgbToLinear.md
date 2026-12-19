[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [color/color-space](../README.md) / srgbToLinear

# Function: srgbToLinear()

> **srgbToLinear**(`value`): `number`

Defined in: [src/color/color-space.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-space.ts#L44)

sRGB 分量（`0..1`）转线性 sRGB。

## Parameters

### value

`number`

sRGB 分量（钳制到 `[0,1]`；非有限值按 0 处理）

## Returns

`number`

线性分量（`[0,1]`）
