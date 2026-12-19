[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/sh9](../README.md) / projectEquirectToSh9

# Function: projectEquirectToSh9()

> **projectEquirectToSh9**(`width`, `height`, `data`, `stride?`): [`Sh9Result`](../interfaces/Sh9Result.md)

Defined in: [src/environment/sh9.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/sh9.ts#L51)

由 equirect 的线性 RGBA float 数据投影出 SH9。

## Parameters

### width

`number`

### height

`number`

### data

`Float32Array`

### stride?

`number` = `1`

采样步长（1 = 全像素）。大图建议 2~8：SH 只需要低频信息，
  步长会同时降低耗时与内存带宽。

## Returns

[`Sh9Result`](../interfaces/Sh9Result.md)
