[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [environment/fog-color](../README.md) / environmentFogColor

# Function: environmentFogColor()

> **environmentFogColor**(`environment`): `number`

Defined in: [src/environment/fog-color.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/environment/fog-color.ts#L16)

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
