[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [environment/brdf-lut](../README.md) / integrateBrdf

# Function: integrateBrdf()

> **integrateBrdf**(`ndotv`, `roughness`, `samples?`): \[`number`, `number`\]

Defined in: [src/environment/brdf-lut.ts:32](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/environment/brdf-lut.ts#L32)

单个 `(NdotV, roughness)` 的 DFG 积分（蒙特卡洛，Smith-Schlick 几何项）。

## Parameters

### ndotv

`number`

法线·视线（`[0,1]`）

### roughness

`number`

粗糙度（`[0,1]`）

### samples?

`number` = `128`

采样数，默认 128

## Returns

\[`number`, `number`\]

`[scale, bias]`（即 A 项与 B 项）
