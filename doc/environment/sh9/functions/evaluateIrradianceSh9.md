[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/sh9](../README.md) / evaluateIrradianceSh9

# Function: evaluateIrradianceSh9()

> **evaluateIrradianceSh9**(`sh`, `x`, `y`, `z`, `out?`): \[`number`, `number`, `number`\]

Defined in: [src/environment/sh9.ts:123](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/sh9.ts#L123)

用 SH9 求某方向的**辐照度**（已含余弦卷积，可直接乘 albedo）。

常量环境 `L = c` 时结果 ≈ `π * c`（Lambert 半球积分的正确值）。

## Parameters

### sh

`Float32Array`

### x

`number`

### y

`number`

### z

`number`

### out?

\[`number`, `number`, `number`\]

## Returns

\[`number`, `number`, `number`\]
