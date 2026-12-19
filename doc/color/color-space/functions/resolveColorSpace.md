[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [color/color-space](../README.md) / resolveColorSpace

# Function: resolveColorSpace()

> **resolveColorSpace**(`value?`): [`COLOR_SPACE`](../enumerations/COLOR_SPACE.md)

Defined in: [src/color/color-space.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-space.ts#L34)

解析非空 colorSpace；省略（`null` / `undefined`）时按线性处理（数据纹理 / 未知来源）。

## Parameters

### value?

[`COLOR_SPACE`](../enumerations/COLOR_SPACE.md) \| `null`

颜色空间（可选）

## Returns

[`COLOR_SPACE`](../enumerations/COLOR_SPACE.md)

解析后的颜色空间（默认 `LINEAR_SRGB`）
