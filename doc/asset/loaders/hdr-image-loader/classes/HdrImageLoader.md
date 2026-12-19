[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/hdr-image-loader](../README.md) / HdrImageLoader

# Class: HdrImageLoader

Defined in: [src/asset/loaders/hdr-image-loader.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L26)

HDR 环境贴图 Loader。

与 `ImageLoader` 并列而不是合并：`AssetSystem` 按 `ASSET_TYPE` 路由，
`.hdr` 走 RGBE 解码 + `queue.writeTexture`，与 `createImageBitmap` 路径完全不同。

产物 `HdrTexture` 恒为 `LINEAR_SRGB`（`.hdr` 数据本身是线性的）。

## Extends

- [`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md)\<[`HDR`](../../../asset-types/enumerations/ASSET_TYPE.md#hdr), [`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md)\>

## Constructors

### Constructor

> **new HdrImageLoader**(`config?`): `HdrImageLoader`

Defined in: [src/asset/loaders/hdr-image-loader.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L34)

#### Parameters

##### config?

[`HdrImageLoaderConfig`](../interfaces/HdrImageLoaderConfig.md) = `{}`

#### Returns

`HdrImageLoader`

#### Overrides

`AbstractAssetLoader<ASSET_TYPE.HDR, HdrTexture>.constructor`

## Properties

### extensions

> `readonly` **extensions**: readonly \[`".hdr"`, `".rgbe"`\]

Defined in: [src/asset/loaders/hdr-image-loader.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L28)

可处理的扩展名；供 AssetSystem 按 URL 推断 Loader

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`extensions`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#extensions)

***

### mimeTypes

> `readonly` **mimeTypes**: readonly \[`"image/vnd.radiance"`, `"image/x-hdr"`\]

Defined in: [src/asset/loaders/hdr-image-loader.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L29)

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

> `readonly` **type**: [`HDR`](../../../asset-types/enumerations/ASSET_TYPE.md#hdr) = `ASSET_TYPE.HDR`

Defined in: [src/asset/loaders/hdr-image-loader.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L27)

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`type`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#type)

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `HdrImageLoader`

Defined in: [src/asset/loaders/hdr-image-loader.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L39)

##### Returns

`HdrImageLoader`

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L111)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`HDR`](../../../asset-types/enumerations/ASSET_TYPE.md#hdr)\>

#### Returns

`boolean`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`canLoad`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#canload)

***

### create()

> **create**(`descriptor`, `context`): `Promise`\<[`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md)\>

Defined in: [src/asset/loaders/hdr-image-loader.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L46)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`HDR`](../../../asset-types/enumerations/ASSET_TYPE.md#hdr)\>

##### context

[`AssetCreateContext`](../../../asset-loader/interfaces/AssetCreateContext.md)

#### Returns

`Promise`\<[`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md)\>

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`create`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/loaders/hdr-image-loader.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L59)

默认回退到资产的 destroy()；具体 Loader 可覆盖以释放额外资源。

#### Parameters

##### asset

[`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md)

#### Returns

`void`

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`destroy`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<[`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md)\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L80)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`HDR`](../../../asset-types/enumerations/ASSET_TYPE.md#hdr)\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md)\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`load`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#load)

***

### peek()

> **peek**(`key`): [`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md) \| `null`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L115)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

[`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md) \| `null`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`peek`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#peek)

***

### recreate()

> **recreate**(`asset`): `void`

Defined in: [src/asset/loaders/hdr-image-loader.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/hdr-image-loader.ts#L63)

#### Parameters

##### asset

[`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md)

#### Returns

`void`

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`recreate`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#recreate)
