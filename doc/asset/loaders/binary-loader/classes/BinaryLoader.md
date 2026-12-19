[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/binary-loader](../README.md) / BinaryLoader

# Class: BinaryLoader

Defined in: [src/asset/loaders/binary-loader.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/binary-loader.ts#L14)

二进制加载器：读取原始字节并返回 [BinaryAsset](../../../assets/binary-asset/classes/BinaryAsset.md)（而非裸 `ArrayBuffer`）。

## Remarks

支持 `.bin` 扩展名 / `application/octet-stream`；通常通过 `BinaryLoader.instance` 使用。

## Extends

- [`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md)\<[`BINARY`](../../../asset-types/enumerations/ASSET_TYPE.md#binary), [`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md)\>

## Constructors

### Constructor

> **new BinaryLoader**(`config?`): `BinaryLoader`

Defined in: [src/asset/loaders/binary-loader.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/binary-loader.ts#L27)

#### Parameters

##### config?

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md) = `{}`

加载器配置（fetch / 超时等）

#### Returns

`BinaryLoader`

#### Overrides

`AbstractAssetLoader<ASSET_TYPE.BINARY, BinaryAsset>.constructor`

## Properties

### extensions

> `readonly` **extensions**: readonly \[`".bin"`\]

Defined in: [src/asset/loaders/binary-loader.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/binary-loader.ts#L18)

支持的扩展名（`.bin`）。

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`extensions`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#extensions)

***

### mimeTypes

> `readonly` **mimeTypes**: readonly \[`"application/octet-stream"`\]

Defined in: [src/asset/loaders/binary-loader.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/binary-loader.ts#L20)

支持的 MIME 类型（`application/octet-stream`）。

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

> `readonly` **type**: [`BINARY`](../../../asset-types/enumerations/ASSET_TYPE.md#binary) = `ASSET_TYPE.BINARY`

Defined in: [src/asset/loaders/binary-loader.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/binary-loader.ts#L16)

资产类型（`BINARY`）。

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`type`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#type)

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `BinaryLoader`

Defined in: [src/asset/loaders/binary-loader.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/binary-loader.ts#L32)

单例（懒创建）。

##### Returns

`BinaryLoader`

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L111)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`BINARY`](../../../asset-types/enumerations/ASSET_TYPE.md#binary)\>

#### Returns

`boolean`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`canLoad`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#canload)

***

### create()

> **create**(`descriptor`, `context`): `Promise`\<[`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md)\>

Defined in: [src/asset/loaders/binary-loader.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/binary-loader.ts#L45)

读取二进制内容并包装为 [BinaryAsset](../../../assets/binary-asset/classes/BinaryAsset.md)。

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`BINARY`](../../../asset-types/enumerations/ASSET_TYPE.md#binary)\>

资产描述（URL 等）

##### context

[`AssetCreateContext`](../../../asset-loader/interfaces/AssetCreateContext.md)

创建上下文（fetch / 取消信号 / 进度上报）

#### Returns

`Promise`\<[`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md)\>

解析后的二进制资产

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`create`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:125](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L125)

默认回退到资产的 destroy()；具体 Loader 可覆盖以释放额外资源。

#### Parameters

##### asset

[`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md)

#### Returns

`void`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`destroy`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<[`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md)\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L80)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`BINARY`](../../../asset-types/enumerations/ASSET_TYPE.md#binary)\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md)\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`load`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#load)

***

### peek()

> **peek**(`key`): [`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md) \| `null`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L115)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

[`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md) \| `null`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`peek`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#peek)

***

### recreate()

> **recreate**(`_asset`): `void` \| `Promise`\<`void`\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:132](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L132)

#### Parameters

##### \_asset

[`BinaryAsset`](../../../assets/binary-asset/classes/BinaryAsset.md)

#### Returns

`void` \| `Promise`\<`void`\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`recreate`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#recreate)
