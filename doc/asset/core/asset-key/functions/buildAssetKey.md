[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-key](../README.md) / buildAssetKey

# Function: buildAssetKey()

> **buildAssetKey**(`descriptor`, `options?`): `string`

Defined in: [src/asset/core/asset-key.ts:125](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-key.ts#L125)

生成缓存 key。

- 显式 key 优先；
- data 源按 mime + 字节哈希生成；
- ImageBitmap 源必须显式提供 key；
- 普通 URL 使用 type + 归一化 URL + options 哈希。

## Parameters

### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)

### options?

[`AssetKeyOptions`](../interfaces/AssetKeyOptions.md) = `{}`

## Returns

`string`
