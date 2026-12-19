[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-types](../README.md) / AssetSource

# Type Alias: AssetSource

> **AssetSource** = \{ `kind`: `"url"`; `url`: `string`; \} \| \{ `data`: `Uint8Array`; `kind`: `"data"`; `mimeType?`: `string`; \} \| \{ `bitmap`: `ImageBitmap`; `kind`: `"bitmap"`; \}

Defined in: [src/asset/asset-types.ts:174](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-types.ts#L174)

资产原始来源。
data / bitmap 源没有真实 URL，必须配合显式 key 使用。
