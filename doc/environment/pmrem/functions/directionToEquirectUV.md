[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/pmrem](../README.md) / directionToEquirectUV

# Function: directionToEquirectUV()

> **directionToEquirectUV**(`x`, `y`, `z`): \[`number`, `number`\]

Defined in: [src/environment/pmrem.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/pmrem.ts#L54)

方向转 equirect uv（`u` 环绕 `0..1`，`v` 0 = 天顶）。

## Parameters

### x

`number`

方向 X

### y

`number`

方向 Y

### z

`number`

方向 Z

## Returns

\[`number`, `number`\]

`[u, v]`
