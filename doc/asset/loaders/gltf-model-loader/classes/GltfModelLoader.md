[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/gltf-model-loader](../README.md) / GltfModelLoader

# Class: GltfModelLoader

Defined in: [src/asset/loaders/gltf-model-loader.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L29)

glTF/GLB 模型 Loader。

解析交给 GltfParser；缓存、引用计数、贴图依赖释放交给 AssetStore。
Parser 与 ImageLoader 按需动态加载，避免仅使用 GltfLoader 时拉起整套几何/着色器依赖。

## Extends

- [`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md)\<[`MODEL`](../../../asset-types/enumerations/ASSET_TYPE.md#model), [`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

## Constructors

### Constructor

> **new GltfModelLoader**(`config?`): `GltfModelLoader`

Defined in: [src/asset/loaders/gltf-model-loader.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L38)

#### Parameters

##### config?

[`GltfModelLoaderConfig`](../interfaces/GltfModelLoaderConfig.md) = `{}`

#### Returns

`GltfModelLoader`

#### Overrides

`AbstractAssetLoader<ASSET_TYPE.MODEL, GltfAssetResource>.constructor`

## Properties

### extensions

> `readonly` **extensions**: readonly \[`".gltf"`, `".glb"`\]

Defined in: [src/asset/loaders/gltf-model-loader.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L31)

可处理的扩展名；供 AssetSystem 按 URL 推断 Loader

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`extensions`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#extensions)

***

### mimeTypes

> `readonly` **mimeTypes**: readonly \[`"model/gltf+json"`, `"model/gltf-binary"`\]

Defined in: [src/asset/loaders/gltf-model-loader.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L32)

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

> `readonly` **type**: [`MODEL`](../../../asset-types/enumerations/ASSET_TYPE.md#model) = `ASSET_TYPE.MODEL`

Defined in: [src/asset/loaders/gltf-model-loader.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L30)

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`type`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#type)

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `GltfModelLoader`

Defined in: [src/asset/loaders/gltf-model-loader.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L44)

##### Returns

`GltfModelLoader`

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L111)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`MODEL`](../../../asset-types/enumerations/ASSET_TYPE.md#model)\>

#### Returns

`boolean`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`canLoad`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#canload)

***

### create()

> **create**(`descriptor`, `context`): `Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

Defined in: [src/asset/loaders/gltf-model-loader.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L51)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`MODEL`](../../../asset-types/enumerations/ASSET_TYPE.md#model)\>

##### context

[`AssetCreateContext`](../../../asset-loader/interfaces/AssetCreateContext.md)

#### Returns

`Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`create`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/loaders/gltf-model-loader.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L67)

默认回退到资产的 destroy()；具体 Loader 可覆盖以释放额外资源。

#### Parameters

##### asset

[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)

#### Returns

`void`

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`destroy`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

Defined in: [src/asset/loaders/abstract-asset-loader.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L80)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`MODEL`](../../../asset-types/enumerations/ASSET_TYPE.md#model)\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`load`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#load)

***

### peek()

> **peek**(`key`): [`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md) \| `null`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L115)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md) \| `null`

#### Inherited from

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`peek`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#peek)

***

### recreate()

> **recreate**(`asset`): `Promise`\<`void`\>

Defined in: [src/asset/loaders/gltf-model-loader.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L71)

#### Parameters

##### asset

[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractAssetLoader`](../../abstract-asset-loader/classes/AbstractAssetLoader.md).[`recreate`](../../abstract-asset-loader/classes/AbstractAssetLoader.md#recreate)
