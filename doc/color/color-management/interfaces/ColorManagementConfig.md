[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [color/color-management](../README.md) / ColorManagementConfig

# Interface: ColorManagementConfig

Defined in: [src/color/color-management.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L35)

颜色管理 / HDR / 色调映射配置（用户可传 Partial）。

## Properties

### defaultInputColorSpace

> **defaultInputColorSpace**: [`COLOR_SPACE`](../../color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/color/color-management.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L43)

未显式声明 colorSpace 的输入颜色默认空间；默认 `SRGB`。

***

### dither

> **dither**: `boolean`

Defined in: [src/color/color-management.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L51)

最终输出是否 dither；默认 false。

***

### exposure

> **exposure**: `number`

Defined in: [src/color/color-management.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L49)

曝光（EV）；默认 0。

***

### fallbackToLdr

> **fallbackToLdr**: `boolean`

Defined in: [src/color/color-management.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L53)

HDR 不可用时是否自动回退 `LDR_SRGB`；默认 true。

***

### hdrFormat

> **hdrFormat**: `"rgba16float"`

Defined in: [src/color/color-management.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L45)

HDR 场景颜色格式；当前只支持 `rgba16float`。

***

### mode

> **mode**: [`COLOR_PIPELINE_MODE`](../enumerations/COLOR_PIPELINE_MODE.md)

Defined in: [src/color/color-management.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L37)

管线模式；默认 `AUTO`。

***

### outputColorSpace

> **outputColorSpace**: [`COLOR_SPACE`](../../color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/color/color-management.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L41)

输出空间；当前只支持 `SRGB`。

***

### toneMapping

> **toneMapping**: [`TONE_MAPPING`](../../tone-mapping/enumerations/TONE_MAPPING.md)

Defined in: [src/color/color-management.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L47)

色调映射算子；默认 `ACES_FILMIC`。

***

### workingColorSpace

> **workingColorSpace**: [`COLOR_SPACE`](../../color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/color/color-management.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L39)

工作空间；当前只支持 `LINEAR_SRGB`。
