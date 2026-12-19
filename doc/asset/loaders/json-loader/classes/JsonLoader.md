[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/json-loader](../README.md) / JsonLoader

# Class: JsonLoader

Defined in: [src/asset/loaders/json-loader.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/json-loader.ts#L17)

JSON Loader；返回 JsonAsset，而不是裸对象。

## Extends

- [`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md)\<[`JSON`](../../../asset-types/enumerations/ASSET_TYPE.md#json), [`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)\<`unknown`\>\>

## Constructors

### Constructor

> **new JsonLoader**(`config?`): `JsonLoader`

Defined in: [src/asset/loaders/json-loader.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/json-loader.ts#L26)

#### Parameters

##### config?

[`JsonLoaderConfig`](../interfaces/JsonLoaderConfig.md) = `{}`

#### Returns

`JsonLoader`

#### Overrides

`AbstractAssetLoader<ASSET_TYPE.JSON, JsonAsset<unknown>>.constructor`

## Properties

### extensions

> `readonly` **extensions**: readonly \[`".json"`\]

Defined in: [src/asset/loaders/json-loader.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/json-loader.ts#L19)

可处理的扩展名；供 AssetSystem 按 URL 推断 Loader

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`extensions`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#extensions)

***

### mimeTypes

> `readonly` **mimeTypes**: readonly \[`"application/json"`\]

Defined in: [src/asset/loaders/json-loader.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/json-loader.ts#L20)

可处理的 MIME；供 AssetSystem 按响应/扩展名推断 Loader

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`mimeTypes`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#mimetypes)

***

### store

> `readonly` **store**: [`AssetStore`](../../../core/asset-store-impl/classes/AssetStore.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L59)

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`store`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#store)

***

### type

> `readonly` **type**: [`JSON`](../../../asset-types/enumerations/ASSET_TYPE.md#json) = `ASSET_TYPE.JSON`

Defined in: [src/asset/loaders/json-loader.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/json-loader.ts#L18)

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`type`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#type)

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `JsonLoader`

Defined in: [src/asset/loaders/json-loader.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/json-loader.ts#L32)

##### Returns

`JsonLoader`

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L111)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`JSON`](../../../asset-types/enumerations/ASSET_TYPE.md#json)\>

#### Returns

`boolean`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`canLoad`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#canload)

***

### create()

> **create**(`descriptor`, `context`): `Promise`\<[`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)\<`unknown`\>\>

Defined in: [src/asset/loaders/json-loader.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/json-loader.ts#L39)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`JSON`](../../../asset-types/enumerations/ASSET_TYPE.md#json)\>

##### context

[`AssetCreateContext`](../../../asset-loader/interfaces/AssetCreateContext.md)

#### Returns

`Promise`\<[`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)\<`unknown`\>\>

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`create`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:125](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L125)

默认回退到资产的 destroy()；具体 Loader 可覆盖以释放额外资源。

#### Parameters

##### asset

[`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)

#### Returns

`void`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`destroy`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<[`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)\<`unknown`\>\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L80)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`JSON`](../../../asset-types/enumerations/ASSET_TYPE.md#json)\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)\<`unknown`\>\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`load`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#load)

***

### peek()

> **peek**(`key`): [`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)\<`unknown`\> \| `null`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L115)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

[`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)\<`unknown`\> \| `null`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`peek`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#peek)

***

### recreate()

> **recreate**(`_asset`): `void` \| `Promise`\<`void`\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:132](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L132)

#### Parameters

##### \_asset

[`JsonAsset`](../../../assets/json-asset/classes/JsonAsset.md)

#### Returns

`void` \| `Promise`\<`void`\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`recreate`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#recreate)
