[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-types](../README.md) / AssetDescriptor

# Interface: AssetDescriptor\<K\>

Defined in: [src/asset/asset-types.ts:183](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L183)

资产描述符。
url 为必填；data / ImageBitmap 等无 URL 源由具体 Loader 的专用方法提供，并要求显式 key。

## Type Parameters

### K

`K` *extends* [`ASSET_TYPE`](../enumerations/ASSET_TYPE.md) = [`ASSET_TYPE`](../enumerations/ASSET_TYPE.md)

## Properties

### cache?

> `optional` **cache?**: [`ASSET_CACHE_MODE`](../enumerations/ASSET_CACHE_MODE.md)

Defined in: [src/asset/asset-types.ts:193](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L193)

默认 ASSET_CACHE_MODE.AUTO

***

### key?

> `optional` **key?**: `string`

Defined in: [src/asset/asset-types.ts:187](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L187)

覆盖自动生成的缓存 key；无 URL 源必须提供

***

### options?

> `optional` **options?**: [`AssetOptionsMap`](AssetOptionsMap.md)\[`K`\]

Defined in: [src/asset/asset-types.ts:188](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L188)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/asset/asset-types.ts:191](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L191)

***

### source?

> `optional` **source?**: [`AssetSource`](../type-aliases/AssetSource.md)

Defined in: [src/asset/asset-types.ts:190](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L190)

替代 url 的原始来源；data/bitmap 需要显式 key

***

### type

> **type**: `K`

Defined in: [src/asset/asset-types.ts:184](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L184)

***

### url

> **url**: `string`

Defined in: [src/asset/asset-types.ts:185](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L185)
