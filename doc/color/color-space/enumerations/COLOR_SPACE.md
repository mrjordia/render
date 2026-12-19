[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [color/color-space](../README.md) / COLOR\_SPACE

# Enumeration: COLOR\_SPACE

Defined in: [src/color/color-space.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-space.ts#L11)

颜色空间定义（配合 sRGB ↔ 线性转换工具）。

## Remarks

约定：
- 工作空间固定为 `LINEAR_SRGB`（scene-referred）；
- 输出空间默认 `SRGB`（display-referred）；
- 未显式声明 colorSpace 的输入颜色默认按 `SRGB` 解释。

## Enumeration Members

### LINEAR\_SRGB

> **LINEAR\_SRGB**: `"linear-srgb"`

Defined in: [src/color/color-space.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-space.ts#L15)

线性 sRGB（scene-referred，光照计算使用）。

***

### SRGB

> **SRGB**: `"srgb"`

Defined in: [src/color/color-space.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-space.ts#L13)

标准 sRGB（display-referred，带伽马）。
