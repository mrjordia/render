[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / PASS\_PRIORITY

# Enumeration: PASS\_PRIORITY

Defined in: [src/constant.ts:284](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L284)

渲染 Pass 的提交优先级（数值越大越晚执行）。

## Enumeration Members

### CLEAR

> **CLEAR**: `0`

Defined in: [src/constant.ts:285](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L285)

***

### COMPUTE

> **COMPUTE**: `25`

Defined in: [src/constant.ts:289](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L289)

在阴影/几何之前提交 GPU 计算（粒子模拟等）

***

### COPY\_SCREEN

> **COPY\_SCREEN**: `400`

Defined in: [src/constant.ts:296](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L296)

***

### FINAL

> **FINAL**: `500`

Defined in: [src/constant.ts:297](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L297)

***

### GEOMETRY

> **GEOMETRY**: `100`

Defined in: [src/constant.ts:293](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L293)

***

### GPGPU

> **GPGPU**: `20`

Defined in: [src/constant.ts:287](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L287)

GPGPU 作业入队（早于粒子 compute，保证"通用计算产出 → 粒子消费"的顺序）

***

### LIGHTING

> **LIGHTING**: `200`

Defined in: [src/constant.ts:294](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L294)

***

### POST\_PROCESS

> **POST\_PROCESS**: `300`

Defined in: [src/constant.ts:295](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L295)

***

### SHADOW

> **SHADOW**: `50`

Defined in: [src/constant.ts:290](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L290)

***

### SKYBOX

> **SKYBOX**: `60`

Defined in: [src/constant.ts:292](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L292)

天空盒：清屏之后、几何之前（`depthWrite = false`，几何随后覆盖）
