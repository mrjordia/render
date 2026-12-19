[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/light-selection](../README.md) / selectLights

# Function: selectLights()

> **selectLights**(`options`, `out`): `number`

Defined in: [src/core/system/light-selection.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-selection.ts#L62)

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
