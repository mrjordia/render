[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/hdr/rgbe-decoder](../README.md) / decodeRgbe

# Function: decodeRgbe()

> **decodeRgbe**(`bytes`, `options?`): [`HdrImageData`](../interfaces/HdrImageData.md)

Defined in: [src/asset/formats/hdr/rgbe-decoder.ts:61](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/hdr/rgbe-decoder.ts#L61)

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
