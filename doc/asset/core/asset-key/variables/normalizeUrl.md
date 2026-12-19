[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-key](../README.md) / normalizeUrl

# Variable: normalizeUrl

> `const` **normalizeUrl**: (`url`, `baseUrl?`) => `string` = `normalizeAssetUrl`

Defined in: [src/asset/core/asset-key.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-key.ts#L35)

兼容简短命名。

URL 归一化：解析为绝对地址并去掉 hash。
解析失败时原样返回，便于 data URI 或自定义协议。

## Parameters

### url

`string`

### baseUrl?

`string`

## Returns

`string`
