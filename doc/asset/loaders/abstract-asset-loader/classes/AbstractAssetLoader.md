[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/abstract-asset-loader](../README.md) / AbstractAssetLoader

# Abstract Class: AbstractAssetLoader\<K, V\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L51)

Loader 基类。

子类只实现 create/destroy/recreate，缓存、去重、引用计数全部交给 AssetStore。
这样分散入口（Loader.load）与统一入口（AssetSystem.load）天然共享同一份缓存。

## Extended by

- [`AudioLoader`](../../audio-loader/classes/AudioLoader.md)
- [`BinaryLoader`](../../binary-loader/classes/BinaryLoader.md)
- [`GltfModelLoader`](../../gltf-model-loader/classes/GltfModelLoader.md)
- [`HdrImageLoader`](../../hdr-image-loader/classes/HdrImageLoader.md)
- [`ImageLoader`](../../image-loader/classes/ImageLoader.md)
- [`JsonLoader`](../../json-loader/classes/JsonLoader.md)
- [`TextLoader`](../../text-loader/classes/TextLoader.md)
- [`VideoLoader`](../../video-loader/classes/VideoLoader.md)

## Type Parameters

### K

`K` *extends* [`ASSET_TYPE`](../../../asset-types/enumerations/ASSET_TYPE.md)

### V

`V` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md)

## Implements

- [`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md)\<`K`, `V`\>

## Properties

### extensions?

> `readonly` `optional` **extensions?**: readonly `string`[]

Defined in: [src/asset/loaders/abstract-asset-loader.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L56)

可处理的扩展名；供 AssetSystem 按 URL 推断 Loader

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`extensions`](../../../asset-loader/interfaces/AssetLoader.md#extensions)

***

### mimeTypes?

> `readonly` `optional` **mimeTypes?**: readonly `string`[]

Defined in: [src/asset/loaders/abstract-asset-loader.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L57)

可处理的 MIME；供 AssetSystem 按响应/扩展名推断 Loader

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`mimeTypes`](../../../asset-loader/interfaces/AssetLoader.md#mimetypes)

***

### store

> `readonly` **store**: [`AssetStore`](../../../core/asset-store-impl/classes/AssetStore.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L59)

***

### type

> `abstract` `readonly` **type**: `K`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L55)

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`type`](../../../asset-loader/interfaces/AssetLoader.md#type)

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L111)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

#### Returns

`boolean`

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`canLoad`](../../../asset-loader/interfaces/AssetLoader.md#canload)

***

### create()

> `abstract` **create**(`descriptor`, `context`): `Promise`\<`V`\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L119)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

##### context

[`AssetCreateContext`](../../../asset-loader/interfaces/AssetCreateContext.md)

#### Returns

`Promise`\<`V`\>

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`create`](../../../asset-loader/interfaces/AssetLoader.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:125](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L125)

默认回退到资产的 destroy()；具体 Loader 可覆盖以释放额外资源。

#### Parameters

##### asset

`V`

#### Returns

`void`

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`destroy`](../../../asset-loader/interfaces/AssetLoader.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<`V`\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L80)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md) = `{}`

#### Returns

`Promise`\<`V`\>

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`load`](../../../asset-loader/interfaces/AssetLoader.md#load)

***

### peek()

> **peek**(`key`): `V` \| `null`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L115)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

`V` \| `null`

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`peek`](../../../asset-loader/interfaces/AssetLoader.md#peek)

***

### recreate()

> **recreate**(`_asset`): `void` \| `Promise`\<`void`\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:132](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L132)

#### Parameters

##### \_asset

`V`

#### Returns

`void` \| `Promise`\<`void`\>

#### Implementation of

[`AssetLoader`](../../../asset-loader/interfaces/AssetLoader.md).[`recreate`](../../../asset-loader/interfaces/AssetLoader.md#recreate)
