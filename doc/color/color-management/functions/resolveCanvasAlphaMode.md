[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/color-management](../README.md) / resolveCanvasAlphaMode

# Function: resolveCanvasAlphaMode()

> **resolveCanvasAlphaMode**(`mode`, `configured?`): [`ALPHA_MODE`](../../../constant/enumerations/ALPHA_MODE.md)

Defined in: [src/color/color-management.ts:186](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/color/color-management.ts#L186)

解析 Canvas alphaMode 默认值。

- 显式配置优先；
- 所有新颜色管线默认 `OPAQUE`，透明背景需显式配置。

## Parameters

### mode

[`COLOR_PIPELINE_MODE`](../enumerations/COLOR_PIPELINE_MODE.md)

### configured?

[`ALPHA_MODE`](../../../constant/enumerations/ALPHA_MODE.md) \| `null`

## Returns

[`ALPHA_MODE`](../../../constant/enumerations/ALPHA_MODE.md)
