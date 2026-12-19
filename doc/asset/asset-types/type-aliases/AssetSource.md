[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-types](../README.md) / AssetSource

# Type Alias: AssetSource

> **AssetSource** = \{ `kind`: `"url"`; `url`: `string`; \} \| \{ `data`: `Uint8Array`; `kind`: `"data"`; `mimeType?`: `string`; \} \| \{ `bitmap`: `ImageBitmap`; `kind`: `"bitmap"`; \}

Defined in: [src/asset/asset-types.ts:174](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L174)

资产原始来源。
data / bitmap 源没有真实 URL，必须配合显式 key 使用。
