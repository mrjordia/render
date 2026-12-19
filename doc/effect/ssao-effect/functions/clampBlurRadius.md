[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [effect/ssao-effect](../README.md) / clampBlurRadius

# Function: clampBlurRadius()

> **clampBlurRadius**(`value`): `number`

Defined in: [src/effect/ssao-effect.ts:50](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/effect/ssao-effect.ts#L50)

模糊半径钳制（0..`MAX_BLUR_RADIUS`，非法值回落 4）。

不抛错：宁可少模糊，也不要让单个配置项打断整条后处理链。

## Parameters

### value

`unknown`

## Returns

`number`
