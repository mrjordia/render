[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/system/light-selection](../README.md) / selectLights

# Function: selectLights()

> **selectLights**(`options`, `out`): `number`

Defined in: [src/core/system/light-selection.ts:62](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-selection.ts#L62)

把选中的灯写入 `out`（复用数组，不返回新数组）。

## Parameters

### options

[`LightSelectionOptions`](../interfaces/LightSelectionOptions.md)

选择输入（灯列表 / 相机 / 视锥 / 预算 / 迟滞）

### out

[`AbstractLightComponent`](../../../../light/abstract-light-component/classes/AbstractLightComponent.md)[]

输出数组（会被清空并填充选中的灯）

## Returns

`number`

被丢弃的灯数量（包含视锥粗筛淘汰与预算溢出）
