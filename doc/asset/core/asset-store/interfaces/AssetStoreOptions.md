[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-store](../README.md) / AssetStoreOptions

# Interface: AssetStoreOptions\<T\>

Defined in: [src/asset/core/asset-store.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L31)

单次 acquire 的选项。
destroy 由具体 Loader 提供；未提供时回退到资产的 destroy()（若存在）。

## Type Parameters

### T

`T` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md) = [`Asset`](../../../asset-types/interfaces/Asset.md)

## Properties

### assetType?

> `optional` **assetType?**: [`ASSET_TYPE`](../../../asset-types/enumerations/ASSET_TYPE.md)

Defined in: [src/asset/core/asset-store.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L32)

***

### bytes?

> `optional` **bytes?**: `number`

Defined in: [src/asset/core/asset-store.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L43)

估算字节数，用于 stats；未知时保持 0

***

### cache?

> `optional` **cache?**: [`ASSET_CACHE_MODE`](../../../asset-types/enumerations/ASSET_CACHE_MODE.md)

Defined in: [src/asset/core/asset-store.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L33)

***

### destroy?

> `optional` **destroy?**: (`asset`) => `void`

Defined in: [src/asset/core/asset-store.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L40)

#### Parameters

##### asset

`T`

#### Returns

`void`

***

### fetch?

> `optional` **fetch?**: [`AssetFetch`](../../../asset-types/type-aliases/AssetFetch.md)

Defined in: [src/asset/core/asset-store.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L36)

***

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void`

Defined in: [src/asset/core/asset-store.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L35)

#### Parameters

##### progress

[`AssetProgress`](../../../asset-types/interfaces/AssetProgress.md)

#### Returns

`void`

***

### recreate?

> `optional` **recreate?**: (`asset`) => `void` \| `Promise`\<`void`\>

Defined in: [src/asset/core/asset-store.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L41)

#### Parameters

##### asset

`T`

#### Returns

`void` \| `Promise`\<`void`\>

***

### resolver?

> `optional` **resolver?**: [`AssetResolver`](../../../asset-loader/interfaces/AssetResolver.md)

Defined in: [src/asset/core/asset-store.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L39)

***

### scheduler?

> `optional` **scheduler?**: [`AssetScheduler`](../../../asset-loader/interfaces/AssetScheduler.md) \| `null`

Defined in: [src/asset/core/asset-store.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L38)

传 null 表示使用默认调度器

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/asset/core/asset-store.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L34)
