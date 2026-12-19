[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [environment/brdf-lut](../README.md) / computeBrdfLut

# Function: computeBrdfLut()

> **computeBrdfLut**(`size?`, `samples?`): `Float32Array`

Defined in: [src/environment/brdf-lut.ts:76](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/environment/brdf-lut.ts#L76)

生成整张 LUT（`size × size`，RGBA float）。

## Parameters

### size?

`number` = `64`

边长（默认 64；`x` 轴为 NdotV，`y` 轴为 roughness）

### samples?

`number` = `128`

每个像素的积分样本数（默认 128）

## Returns

`Float32Array`

长度为 `size × size × 4` 的 RGBA float 数组
