[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/ssao-effect](../README.md) / clampSamples

# Function: clampSamples()

> **clampSamples**(`value`): `number`

Defined in: [src/effect/ssao-effect.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/ssao-effect.ts#L61)

采样数钳制到着色器的 `MAX_SAMPLES`（32）以内。

超出范围不抛错：宁可少采样，也不要让单个配置项打断整条后处理链。

## Parameters

### value

`unknown`

## Returns

`number`
