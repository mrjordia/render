[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/ssao-effect](../README.md) / clampBlurRadius

# Function: clampBlurRadius()

> **clampBlurRadius**(`value`): `number`

Defined in: [src/effect/ssao-effect.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/ssao-effect.ts#L50)

模糊半径钳制（0..`MAX_BLUR_RADIUS`，非法值回落 4）。

不抛错：宁可少模糊，也不要让单个配置项打断整条后处理链。

## Parameters

### value

`unknown`

## Returns

`number`
