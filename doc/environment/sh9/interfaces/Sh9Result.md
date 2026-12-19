[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/sh9](../README.md) / Sh9Result

# Interface: Sh9Result

Defined in: [src/environment/sh9.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/sh9.ts#L23)

球谐（SH9）计算结果（系数 + 强度等）。

## Properties

### averageColor

> **averageColor**: \[`number`, `number`, `number`\]

Defined in: [src/environment/sh9.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/sh9.ts#L27)

环境的平均辐亮度（用于 fog / 背景兜底）

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/environment/sh9.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/sh9.ts#L29)

参与投影的样本数（诊断用）

***

### sh

> **sh**: `Float32Array`

Defined in: [src/environment/sh9.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/sh9.ts#L25)

27 个 float：`sh[i * 3 + channel]`
