[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/color-space](../README.md) / linearToSrgb

# Function: linearToSrgb()

> **linearToSrgb**(`value`): `number`

Defined in: [src/color/color-space.ts:60](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/color/color-space.ts#L60)

线性 sRGB 分量转 sRGB（`0..1`）。

## Parameters

### value

`number`

线性分量（钳制到 `[0,1]`；非有限值按 0 处理）

## Returns

`number`

sRGB 分量（`[0,1]`）
