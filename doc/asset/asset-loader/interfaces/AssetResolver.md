[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-loader](../README.md) / AssetResolver

# Interface: AssetResolver

Defined in: [src/asset/asset-loader.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L42)

Loader 内部加载依赖资产（例如 glTF 贴图）。
依赖会使用同一个 AssetStore，从而与统一入口共享缓存与引用计数。

## Methods

### load()

> **load**\<`K`\>(`descriptor`, `options?`): `Promise`\<[`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\]\>

Defined in: [src/asset/asset-loader.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L43)

#### Type Parameters

##### K

`K` *extends* [`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

##### options?

[`AssetLoadOptions`](AssetLoadOptions.md)

#### Returns

`Promise`\<[`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\]\>

***

### release()

> **release**(`asset`): `void`

Defined in: [src/asset/asset-loader.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L48)

#### Parameters

##### asset

[`Asset`](../../asset-types/interfaces/Asset.md)

#### Returns

`void`

***

### retain()

> **retain**\<`T`\>(`asset`): `T`

Defined in: [src/asset/asset-loader.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L47)

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../asset-types/interfaces/Asset.md)

#### Parameters

##### asset

`T`

#### Returns

`T`
