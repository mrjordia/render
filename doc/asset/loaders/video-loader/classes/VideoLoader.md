[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/video-loader](../README.md) / VideoLoader

# Class: VideoLoader

Defined in: [src/asset/loaders/video-loader.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L18)

视频 Loader；返回 VideoAsset，拥有元素、纹理与播放状态。

## Extends

- [`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md)\<[`VIDEO`](../../../asset-types/enumerations/ASSET_TYPE.md#video), [`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md)\>

## Constructors

### Constructor

> **new VideoLoader**(`config?`): `VideoLoader`

Defined in: [src/asset/loaders/video-loader.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L31)

#### Parameters

##### config?

[`VideoLoaderConfig`](../interfaces/VideoLoaderConfig.md) = `{}`

#### Returns

`VideoLoader`

#### Overrides

`AbstractAssetLoader<ASSET_TYPE.VIDEO, VideoAssetImpl>.constructor`

## Properties

### extensions

> `readonly` **extensions**: readonly \[`".mp4"`, `".webm"`, `".ogv"`, `".ogg"`, `".mov"`, `".m4v"`\]

Defined in: [src/asset/loaders/video-loader.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L20)

可处理的扩展名；供 AssetSystem 按 URL 推断 Loader

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`extensions`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#extensions)

***

### mimeTypes

> `readonly` **mimeTypes**: readonly \[`"video/mp4"`, `"video/webm"`, `"video/ogg"`, `"video/quicktime"`\]

Defined in: [src/asset/loaders/video-loader.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L21)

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

> `readonly` **type**: [`VIDEO`](../../../asset-types/enumerations/ASSET_TYPE.md#video) = `ASSET_TYPE.VIDEO`

Defined in: [src/asset/loaders/video-loader.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L19)

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`type`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#type)

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `VideoLoader`

Defined in: [src/asset/loaders/video-loader.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L36)

##### Returns

`VideoLoader`

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L111)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`VIDEO`](../../../asset-types/enumerations/ASSET_TYPE.md#video)\>

#### Returns

`boolean`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`canLoad`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#canload)

***

### create()

> **create**(`descriptor`, `context`): `Promise`\<[`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md)\>

Defined in: [src/asset/loaders/video-loader.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L43)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`VIDEO`](../../../asset-types/enumerations/ASSET_TYPE.md#video)\>

##### context

[`AssetCreateContext`](../../../asset-loader/interfaces/AssetCreateContext.md)

#### Returns

`Promise`\<[`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md)\>

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`create`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/loaders/video-loader.ts:89](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L89)

默认回退到资产的 destroy()；具体 Loader 可覆盖以释放额外资源。

#### Parameters

##### asset

[`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md)

#### Returns

`void`

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`destroy`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<[`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md)\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L80)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`VIDEO`](../../../asset-types/enumerations/ASSET_TYPE.md#video)\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md)\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`load`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#load)

***

### peek()

> **peek**(`key`): [`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md) \| `null`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L115)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

[`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md) \| `null`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`peek`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#peek)

***

### recreate()

> **recreate**(`asset`): `void`

Defined in: [src/asset/loaders/video-loader.ts:93](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/video-loader.ts#L93)

#### Parameters

##### asset

[`VideoAssetImpl`](../../../assets/video-asset/classes/VideoAssetImpl.md)

#### Returns

`void`

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`recreate`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#recreate)
