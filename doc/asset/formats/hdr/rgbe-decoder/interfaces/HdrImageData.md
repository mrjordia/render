[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/hdr/rgbe-decoder](../README.md) / HdrImageData

# Interface: HdrImageData

Defined in: [src/asset/formats/hdr/rgbe-decoder.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/hdr/rgbe-decoder.ts#L15)

Radiance `.hdr`（RGBE）解码器。

纯 CPU、零 GPU 依赖，便于在无设备环境做单测。

支持：
- 头部 `#?RADIANCE` / `#?RGBE`；
- `FORMAT=32-bit_rle_rgbe`（及 `_xyze`，按 RGB 处理）；
- 分辨率行 `-Y h +X w`（`-Y` 顶行在前；`+Y` 需翻转；`-X` 镜像列）；
- **new-style RLE**（每通道 run/literal）与 **flat / old-style RLE**（`1,1,1,count` 重复）。

输出为 **线性** RGBA float32（`.hdr` 本身就是线性数据，不做 tonemap、不做 sRGB 解码）。

## Properties

### data

> **data**: `Float32Array`

Defined in: [src/asset/formats/hdr/rgbe-decoder.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/hdr/rgbe-decoder.ts#L24)

RGBA，线性浮点，行主序。

默认「文件的第一行写到 data 的第 0 行」（与 `ImageTexture` 的
`copyExternalImageToTexture` 约定一致）；`flipY: true` 或头部为 `+Y` 时上下翻转。

***

### height

> **height**: `number`

Defined in: [src/asset/formats/hdr/rgbe-decoder.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/hdr/rgbe-decoder.ts#L17)

***

### width

> **width**: `number`

Defined in: [src/asset/formats/hdr/rgbe-decoder.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/hdr/rgbe-decoder.ts#L16)
