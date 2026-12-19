[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-shader-context](../README.md) / MaterialShaderContext

# Interface: MaterialShaderContext

Defined in: [src/material/material-shader-context.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shader-context.ts#L23)

只包含会影响 shader define 的颜色管理状态；不进入材质 UBO。

## Remarks

材质按该上下文决定输出变换 define：`HDR` 输出线性 HDR（由 `OutputPass` 处理）；
`LDR_SRGB` / `AUTO` 产生 `OUTPUT_TONEMAP`，并在 `encodeOutput = true`（直接写 Canvas 且无后处理）时
追加 `OUTPUT_SRGB`。

自定义材质 / `ShaderMaterial` 必须遵守该契约：使用引擎 helper 时按引擎注入的 define 调用
`finalizeColor`；显式 raw 输出则自行完成色调映射与 sRGB 编码，否则在 HDR / 后处理视口下颜色会不一致。

`ShaderMaterial` 在 `features.fragment.colorOutput: 'engine'`（默认）时自动
`#include "common/method/tonemap"` 注入这些 define 并提供 `finalizeColor`；选择 `'raw'` 时引擎不注入
输出 define 与 helper，需要用户自行处理（`common/method/color` 提供 sRGB / 线性转换函数）。

## Properties

### colorManagement

> **colorManagement**: [`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/material/material-shader-context.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shader-context.ts#L25)

已解析的颜色管理配置。

***

### encodeOutput

> **encodeOutput**: `boolean`

Defined in: [src/material/material-shader-context.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shader-context.ts#L27)

是否由材质直接编码到 Canvas（LDR_SRGB 且无 RenderTarget/后处理）。
