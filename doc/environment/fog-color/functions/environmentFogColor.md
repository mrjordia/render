[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/fog-color](../README.md) / environmentFogColor

# Function: environmentFogColor()

> **environmentFogColor**(`environment`): `number`

Defined in: [src/environment/fog-color.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/fog-color.ts#L16)

由环境的平均色推出一个**雾色**（hex，按 sRGB 输入约定）。

用途：`scene.config.background = { type: 'environment' }` 时，让远景与天空衔接，
避免「天空是亮蓝、雾是灰色」的断层。

`Environment.averageColor` 是线性值，这里转回 sRGB 再打包成 hex
（`packFog` 会再按 `colorSpace` 转回线性，所以往返是自洽的）。

## Parameters

### environment

[`Environment`](../../environment/classes/Environment.md)

环境实例

## Returns

`number`

`0xRRGGBB` 形式的雾色（sRGB 输入约定）
