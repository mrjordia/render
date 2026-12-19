[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/pass/clear-pass](../README.md) / resolveClearColor

# Function: resolveClearColor()

> **resolveClearColor**(`clear`, `mode`, `targetColorSpace?`): \[`number`, `number`, `number`, `number`\]

Defined in: [src/core/pass/clear-pass.ts:23](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/pass/clear-pass.ts#L23)

解析清屏色（纯函数，便于单测）。

## Parameters

### clear

`Pick`\<[`ViewportClearOptions`](../../../viewport/interfaces/ViewportClearOptions.md), `"colorClearValue"` \| `"colorClearColorSpace"`\>

视口清屏选项（取其清屏色与颜色空间）

### mode

[`COLOR_PIPELINE_MODE`](../../../../color/color-management/enumerations/COLOR_PIPELINE_MODE.md)

颜色管线模式（HDR / LDR_SRGB 等）

### targetColorSpace?

[`COLOR_SPACE`](../../../../color/color-space/enumerations/COLOR_SPACE.md)

目标颜色空间；省略时按 `mode` 推导

## Returns

\[`number`, `number`, `number`, `number`\]

`[r, g, b, a]`（已按目标空间处理）

## Remarks

- LDR 直出 Canvas：保持原始 sRGB 清屏色；
- LDR 中间 RT / HDR RT：按目标 colorSpace 转线性。
