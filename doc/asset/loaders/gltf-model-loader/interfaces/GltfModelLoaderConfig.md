[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/gltf-model-loader](../README.md) / GltfModelLoaderConfig

# Interface: GltfModelLoaderConfig

Defined in: [src/asset/loaders/gltf-model-loader.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L17)

glTF 模型加载器配置。

## Extends

- [`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md)

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L28)

相对 URL 基准目录

#### Inherited from

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md).[`baseUrl`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md#baseurl)

***

### fetch?

> `optional` **fetch?**: [`AssetFetch`](../../../asset-types/type-aliases/AssetFetch.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L29)

#### Inherited from

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md).[`fetch`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md#fetch)

***

### headers?

> `optional` **headers?**: `HeadersInit`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L35)

#### Inherited from

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md).[`headers`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md#headers)

***

### imageLoader?

> `optional` **imageLoader?**: [`ImageLoader`](../../image-loader/classes/ImageLoader.md)

Defined in: [src/asset/loaders/gltf-model-loader.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L19)

贴图依赖 Loader；默认按需加载 ImageLoader.instance，需与 store 保持一致

***

### parser?

> `optional` **parser?**: [`GltfParser`](../../../formats/gltf/gltf-parser/classes/GltfParser.md)

Defined in: [src/asset/loaders/gltf-model-loader.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-model-loader.ts#L20)

***

### resolver?

> `optional` **resolver?**: [`AssetResolver`](../../../asset-loader/interfaces/AssetResolver.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L32)

依赖资产解析器（glTF 等需要）；普通 Loader 可省略

#### Inherited from

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md).[`resolver`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md#resolver)

***

### retry?

> `optional` **retry?**: [`RetryPolicy`](../../../asset-types/interfaces/RetryPolicy.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L33)

#### Inherited from

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md).[`retry`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md#retry)

***

### scheduler?

> `optional` **scheduler?**: [`AssetScheduler`](../../../asset-loader/interfaces/AssetScheduler.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L30)

#### Inherited from

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md).[`scheduler`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md#scheduler)

***

### store?

> `optional` **store?**: [`AssetStore`](../../../core/asset-store-impl/classes/AssetStore.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L26)

共享缓存；默认 AssetStore.global

#### Inherited from

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md).[`store`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md#store)

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L34)

#### Inherited from

[`AbstractAssetLoaderConfig`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md).[`timeoutMs`](../../abstract-asset-loader/interfaces/AbstractAssetLoaderConfig.md#timeoutms)
