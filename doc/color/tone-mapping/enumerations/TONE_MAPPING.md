[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/tone-mapping](../README.md) / TONE\_MAPPING

# Enumeration: TONE\_MAPPING

Defined in: [src/color/tone-mapping.ts:6](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/tone-mapping.ts#L6)

色调映射算子。

默认 `ACES_FILMIC`。

## Enumeration Members

### ACES\_FILMIC

> **ACES\_FILMIC**: `"aces-filmic"`

Defined in: [src/color/tone-mapping.ts:14](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/tone-mapping.ts#L14)

Narkowicz ACES 近似，HDR 默认。

***

### FILMIC

> **FILMIC**: `"filmic"`

Defined in: [src/color/tone-mapping.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/tone-mapping.ts#L16)

Hable / Uncharted2 风格 Filmic。

***

### NONE

> **NONE**: `"none"`

Defined in: [src/color/tone-mapping.ts:8](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/tone-mapping.ts#L8)

不映射，仅做 sRGB 编码与钳制（UI / 调试用）。

***

### REINHARD

> **REINHARD**: `"reinhard"`

Defined in: [src/color/tone-mapping.ts:10](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/tone-mapping.ts#L10)

逐通道 Reinhard：c / (1 + c)，兼容当前 MeshStandardMaterial。

***

### REINHARD\_LUMINANCE

> **REINHARD\_LUMINANCE**: `"reinhard-luminance"`

Defined in: [src/color/tone-mapping.ts:12](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/tone-mapping.ts#L12)

按亮度 Reinhard，保留高光色相。
