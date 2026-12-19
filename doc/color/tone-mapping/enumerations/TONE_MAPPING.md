[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [color/tone-mapping](../README.md) / TONE\_MAPPING

# Enumeration: TONE\_MAPPING

Defined in: [src/color/tone-mapping.ts:6](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/tone-mapping.ts#L6)

色调映射算子。

默认 `ACES_FILMIC`。

## Enumeration Members

### ACES\_FILMIC

> **ACES\_FILMIC**: `"aces-filmic"`

Defined in: [src/color/tone-mapping.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/tone-mapping.ts#L14)

Narkowicz ACES 近似，HDR 默认。

***

### FILMIC

> **FILMIC**: `"filmic"`

Defined in: [src/color/tone-mapping.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/tone-mapping.ts#L16)

Hable / Uncharted2 风格 Filmic。

***

### NONE

> **NONE**: `"none"`

Defined in: [src/color/tone-mapping.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/tone-mapping.ts#L8)

不映射，仅做 sRGB 编码与钳制（UI / 调试用）。

***

### REINHARD

> **REINHARD**: `"reinhard"`

Defined in: [src/color/tone-mapping.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/tone-mapping.ts#L10)

逐通道 Reinhard：c / (1 + c)，兼容当前 MeshStandardMaterial。

***

### REINHARD\_LUMINANCE

> **REINHARD\_LUMINANCE**: `"reinhard-luminance"`

Defined in: [src/color/tone-mapping.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/tone-mapping.ts#L12)

按亮度 Reinhard，保留高光色相。
