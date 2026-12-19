[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/image-loader](../README.md) / ImageLoader

# Class: ImageLoader

Defined in: [src/asset/loaders/image-loader.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L23)

图片 Loader；返回可直接赋给材质的 ImageTexture。

## Extends

- [`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md)\<[`IMAGE`](../../../asset-types/enumerations/ASSET_TYPE.md#image), [`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md)\>

## Constructors

### Constructor

> **new ImageLoader**(`config?`): `ImageLoader`

Defined in: [src/asset/loaders/image-loader.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L46)

#### Parameters

##### config?

[`ImageLoaderConfig`](../interfaces/ImageLoaderConfig.md) = `{}`

#### Returns

`ImageLoader`

#### Overrides

`AbstractAssetLoader<ASSET_TYPE.IMAGE, ImageTexture>.constructor`

## Properties

### extensions

> `readonly` **extensions**: readonly \[`".png"`, `".jpg"`, `".jpeg"`, `".webp"`, `".gif"`, `".bmp"`, `".avif"`\]

Defined in: [src/asset/loaders/image-loader.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L25)

可处理的扩展名；供 AssetSystem 按 URL 推断 Loader

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`extensions`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#extensions)

***

### mimeTypes

> `readonly` **mimeTypes**: readonly \[`"image/png"`, `"image/jpeg"`, `"image/webp"`, `"image/gif"`, `"image/bmp"`, `"image/avif"`\]

Defined in: [src/asset/loaders/image-loader.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L34)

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

> `readonly` **type**: [`IMAGE`](../../../asset-types/enumerations/ASSET_TYPE.md#image) = `ASSET_TYPE.IMAGE`

Defined in: [src/asset/loaders/image-loader.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L24)

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`type`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#type)

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `ImageLoader`

Defined in: [src/asset/loaders/image-loader.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L51)

##### Returns

`ImageLoader`

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L111)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`IMAGE`](../../../asset-types/enumerations/ASSET_TYPE.md#image)\>

#### Returns

`boolean`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`canLoad`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#canload)

***

### create()

> **create**(`descriptor`, `context`): `Promise`\<[`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md)\>

Defined in: [src/asset/loaders/image-loader.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L58)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`IMAGE`](../../../asset-types/enumerations/ASSET_TYPE.md#image)\>

##### context

[`AssetCreateContext`](../../../asset-loader/interfaces/AssetCreateContext.md)

#### Returns

`Promise`\<[`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md)\>

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`create`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/loaders/image-loader.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L74)

默认回退到资产的 destroy()；具体 Loader 可覆盖以释放额外资源。

#### Parameters

##### asset

[`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md)

#### Returns

`void`

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`destroy`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<[`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md)\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L80)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`IMAGE`](../../../asset-types/enumerations/ASSET_TYPE.md#image)\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md)\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`load`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#load)

***

### peek()

> **peek**(`key`): [`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md) \| `null`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L115)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

[`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md) \| `null`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`peek`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#peek)

***

### recreate()

> **recreate**(`asset`): `Promise`\<`void`\>

Defined in: [src/asset/loaders/image-loader.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/image-loader.ts#L78)

#### Parameters

##### asset

[`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md)

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`recreate`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#recreate)
