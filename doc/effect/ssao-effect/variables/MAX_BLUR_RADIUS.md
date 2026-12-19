[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [effect/ssao-effect](../README.md) / MAX\_BLUR\_RADIUS

# Variable: MAX\_BLUR\_RADIUS

> `const` **MAX\_BLUR\_RADIUS**: `8` = `8`

Defined in: [src/effect/ssao-effect.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/effect/ssao-effect.ts#L36)

双边模糊半径上限（与 `shader/post/ssao/blur` 的 `MAX_RADIUS` 保持一致）。

three.js 的双边模糊用 `kernelRadius = 8`、Babylon 的 `bilateralSamples = 16`；
半径 2（5 tap）只能把方差降到 1/√5≈0.45，抹不平 8~16 采样的残差。
