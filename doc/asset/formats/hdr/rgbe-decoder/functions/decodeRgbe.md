[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/hdr/rgbe-decoder](../README.md) / decodeRgbe

# Function: decodeRgbe()

> **decodeRgbe**(`bytes`, `options?`): [`HdrImageData`](../interfaces/HdrImageData.md)

Defined in: [src/asset/formats/hdr/rgbe-decoder.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/hdr/rgbe-decoder.ts#L61)

解码 `.hdr` 字节流。

## Parameters

### bytes

`Uint8Array`

### options?

[`RgbeDecodeOptions`](../interfaces/RgbeDecodeOptions.md) = `{}`

## Returns

[`HdrImageData`](../interfaces/HdrImageData.md)

## Throws

Error 头部非法 / 尺寸非法 / RLE 尺寸不匹配 / 数据截断
