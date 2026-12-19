[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / LIGHT\_BINDING\_INDEX

# Enumeration: LIGHT\_BINDING\_INDEX

Defined in: [src/constant.ts:463](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L463)

Light/Environment BindGroup（`@group(1)`）内的 binding 索引。

## Enumeration Members

### ENV\_BRDF\_LUT

> **ENV\_BRDF\_LUT**: `6`

Defined in: [src/constant.ts:473](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L473)

BRDF LUT（split-sum 的 DFG）

***

### ENV\_SAMPLER

> **ENV\_SAMPLER**: `7`

Defined in: [src/constant.ts:475](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L475)

环境采样器（LINEAR + CLAMP_TO_EDGE，cube 需要）

***

### ENV\_SPECULAR

> **ENV\_SPECULAR**: `5`

Defined in: [src/constant.ts:471](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L471)

预过滤镜面 cube（PMREM mip 链）

***

### ENVIRONMENT

> **ENVIRONMENT**: `4`

Defined in: [src/constant.ts:469](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L469)

环境参数 UBO（SH9 + params，160B）

***

### LIGHT\_PARAMS

> **LIGHT\_PARAMS**: `8`

Defined in: [src/constant.ts:480](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L480)

本帧实际灯数（16B UBO：`count` + 3 个保留）。
片元循环用它提前 `break`，避免灯少时也付满 `MAX_LIGHTS` 次代价。

***

### LIGHTS\_IN

> **LIGHTS\_IN**: `0`

Defined in: [src/constant.ts:464](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L464)

***

### LIGHTS\_SHADOW

> **LIGHTS\_SHADOW**: `1`

Defined in: [src/constant.ts:465](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L465)

***

### SHADOW\_SAMPLER

> **SHADOW\_SAMPLER**: `2`

Defined in: [src/constant.ts:466](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L466)

***

### SHADOW\_TEXTURE

> **SHADOW\_TEXTURE**: `3`

Defined in: [src/constant.ts:467](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L467)
