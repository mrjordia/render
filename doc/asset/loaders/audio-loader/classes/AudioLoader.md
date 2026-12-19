[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/audio-loader](../README.md) / AudioLoader

# Class: AudioLoader

Defined in: [src/asset/loaders/audio-loader.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L18)

音频 Loader；返回 AudioAsset，支持解码与流式两种模式。

## Extends

- [`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md)\<[`AUDIO`](../../../asset-types/enumerations/ASSET_TYPE.md#audio), [`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md)\>

## Constructors

### Constructor

> **new AudioLoader**(`config?`): `AudioLoader`

Defined in: [src/asset/loaders/audio-loader.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L34)

#### Parameters

##### config?

[`AudioLoaderConfig`](../interfaces/AudioLoaderConfig.md) = `{}`

#### Returns

`AudioLoader`

#### Overrides

`AbstractAssetLoader<ASSET_TYPE.AUDIO, AudioAssetImpl>.constructor`

## Properties

### extensions

> `readonly` **extensions**: readonly \[`".mp3"`, `".ogg"`, `".wav"`, `".m4a"`, `".aac"`, `".flac"`, `".webm"`\]

Defined in: [src/asset/loaders/audio-loader.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L20)

可处理的扩展名；供 AssetSystem 按 URL 推断 Loader

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`extensions`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#extensions)

***

### mimeTypes

> `readonly` **mimeTypes**: readonly \[`"audio/mpeg"`, `"audio/ogg"`, `"audio/wav"`, `"audio/mp4"`, `"audio/aac"`, `"audio/flac"`, `"audio/webm"`\]

Defined in: [src/asset/loaders/audio-loader.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L21)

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

> `readonly` **type**: [`AUDIO`](../../../asset-types/enumerations/ASSET_TYPE.md#audio) = `ASSET_TYPE.AUDIO`

Defined in: [src/asset/loaders/audio-loader.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L19)

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`type`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#type)

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `AudioLoader`

Defined in: [src/asset/loaders/audio-loader.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L39)

##### Returns

`AudioLoader`

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L111)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`AUDIO`](../../../asset-types/enumerations/ASSET_TYPE.md#audio)\>

#### Returns

`boolean`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`canLoad`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#canload)

***

### create()

> **create**(`descriptor`, `context`): `Promise`\<[`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md)\>

Defined in: [src/asset/loaders/audio-loader.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L46)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`AUDIO`](../../../asset-types/enumerations/ASSET_TYPE.md#audio)\>

##### context

[`AssetCreateContext`](../../../asset-loader/interfaces/AssetCreateContext.md)

#### Returns

`Promise`\<[`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md)\>

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`create`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/loaders/audio-loader.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L56)

默认回退到资产的 destroy()；具体 Loader 可覆盖以释放额外资源。

#### Parameters

##### asset

[`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md)

#### Returns

`void`

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`destroy`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<[`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md)\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L80)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`AUDIO`](../../../asset-types/enumerations/ASSET_TYPE.md#audio)\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md)\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`load`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#load)

***

### peek()

> **peek**(`key`): [`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md) \| `null`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L115)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

[`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md) \| `null`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`peek`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#peek)

***

### recreate()

> **recreate**(`_asset`): `void`

Defined in: [src/asset/loaders/audio-loader.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/audio-loader.ts#L60)

#### Parameters

##### \_asset

[`AudioAssetImpl`](../../../assets/audio-asset/classes/AudioAssetImpl.md)

#### Returns

`void`

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`recreate`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#recreate)
