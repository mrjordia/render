[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-loader](../README.md) / AssetLoadOptions

# Interface: AssetLoadOptions

Defined in: [src/asset/asset-loader.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L14)

分散入口与统一入口共用的加载选项。

## Properties

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void`

Defined in: [src/asset/asset-loader.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L16)

#### Parameters

##### progress

[`AssetProgress`](../../asset-types/interfaces/AssetProgress.md)

#### Returns

`void`

***

### retry?

> `optional` **retry?**: [`RetryPolicy`](../../asset-types/interfaces/RetryPolicy.md)

Defined in: [src/asset/asset-loader.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L17)

***

### scheduler?

> `optional` **scheduler?**: [`AssetScheduler`](AssetScheduler.md) \| `null`

Defined in: [src/asset/asset-loader.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L20)

传 null 可绕开全局并发队列

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/asset/asset-loader.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L15)

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/asset/asset-loader.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L18)
