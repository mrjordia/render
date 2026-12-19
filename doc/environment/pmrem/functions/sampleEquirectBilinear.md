[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [environment/pmrem](../README.md) / sampleEquirectBilinear

# Function: sampleEquirectBilinear()

> **sampleEquirectBilinear**(`width`, `height`, `data`, `u`, `v`, `out`): `void`

Defined in: [src/environment/pmrem.ts:88](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/environment/pmrem.ts#L88)

equirect 双线性采样（`u` 环绕、`v` 夹紧）。

## Parameters

### width

`number`

图像宽度

### height

`number`

图像高度

### data

`Float32Array`

RGBA float 数据

### u

`number`

环绕坐标（`0..1`）

### v

`number`

纵向坐标（`0..1`）

### out

`Float32Array`

长度 ≥ 3 的输出缓冲，写入 rgb

## Returns

`void`
