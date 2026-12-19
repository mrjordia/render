[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/texture-bytes](../README.md) / estimateTextureBytes

# Function: estimateTextureBytes()

> **estimateTextureBytes**(`format`, `width`, `height`, `sampleCount?`): `number`

Defined in: [src/core/render/texture-bytes.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/texture-bytes.ts#L66)

估算单张纹理的显存占用（字节）。

## Parameters

### format

`string`

纹理格式

### width

`number`

宽度（像素）

### height

`number`

高度（像素）

### sampleCount?

`number` = `1`

MSAA 采样数（≥1），默认 1；字节数按采样数放大

## Returns

`number`

估算字节数

## Remarks

尺寸取整后按「宽 × 高 × 每像素字节 × 采样数」计算；未知格式按兜底字节数。
