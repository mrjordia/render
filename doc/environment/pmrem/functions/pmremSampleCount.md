[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/pmrem](../README.md) / pmremSampleCount

# Function: pmremSampleCount()

> **pmremSampleCount**(`mip`, `mipCount`): `number`

Defined in: [src/environment/pmrem.ts:161](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/pmrem.ts#L161)

每级 mip 的 GGX 采样数。

## Parameters

### mip

`number`

目标 mip 级

### mipCount

`number`

mip 总数

## Returns

`number`

该级的采样数（mip0 为 0）

## Remarks

mip0 **不做**过滤（粗糙度 0 必须是镜面），因此采样数为 0；
之后随粗糙度上升逐步减少（粗糙时被积函数更平滑）。
