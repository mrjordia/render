[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [color/color-management](../README.md) / COLOR\_PIPELINE\_MODE

# Enumeration: COLOR\_PIPELINE\_MODE

Defined in: [src/color/color-management.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L13)

渲染颜色管线模式。

- `LDR_SRGB`：输入解码 + tonemap + sRGB 编码（直接写 Canvas）；
- `HDR`：场景渲染到 rgba16float，最终由 OutputPass 统一输出；
- `AUTO`：支持 HDR 时用 HDR，否则 LDR_SRGB。

## Enumeration Members

### AUTO

> **AUTO**: `"auto"`

Defined in: [src/color/color-management.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L19)

自动：支持 HDR 时用 HDR，否则 LDR_SRGB。

***

### HDR

> **HDR**: `"hdr"`

Defined in: [src/color/color-management.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L17)

HDR：内部 rgba16float RT + Present/OutputPass。

***

### LDR\_SRGB

> **LDR\_SRGB**: `"ldr-srgb"`

Defined in: [src/color/color-management.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L15)

LDR：输入解码 + tonemap + sRGB 编码（直接写 Canvas）。
