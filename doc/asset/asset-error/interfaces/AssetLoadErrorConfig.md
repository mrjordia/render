[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-error](../README.md) / AssetLoadErrorConfig

# Interface: AssetLoadErrorConfig

Defined in: [src/asset/asset-error.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-error.ts#L14)

资产加载错误配置。

## Properties

### assetType

> **assetType**: [`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)

Defined in: [src/asset/asset-error.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-error.ts#L16)

***

### key

> **key**: `string`

Defined in: [src/asset/asset-error.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-error.ts#L15)

***

### message

> **message**: `string`

Defined in: [src/asset/asset-error.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-error.ts#L18)

***

### originalError?

> `optional` **originalError?**: `unknown`

Defined in: [src/asset/asset-error.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-error.ts#L21)

***

### phase

> **phase**: [`ASSET_ERROR_PHASE`](../enumerations/ASSET_ERROR_PHASE.md)

Defined in: [src/asset/asset-error.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-error.ts#L17)

***

### retryable?

> `optional` **retryable?**: `boolean`

Defined in: [src/asset/asset-error.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-error.ts#L20)

默认 false；网络错误与 5xx 由加载层标记为 true
