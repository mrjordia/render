[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/abstract-asset-loader](../README.md) / AbstractAssetLoaderConfig

# Interface: AbstractAssetLoaderConfig

Defined in: [src/asset/loaders/abstract-asset-loader.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L24)

资产加载器基础配置。

## Extended by

- [`AudioLoaderConfig`](../../audio-loader/interfaces/AudioLoaderConfig.md)
- [`GltfModelLoaderConfig`](../../gltf-model-loader/interfaces/GltfModelLoaderConfig.md)
- [`HdrImageLoaderConfig`](../../hdr-image-loader/interfaces/HdrImageLoaderConfig.md)
- [`ImageLoaderConfig`](../../image-loader/interfaces/ImageLoaderConfig.md)
- [`JsonLoaderConfig`](../../json-loader/interfaces/JsonLoaderConfig.md)
- [`TextLoaderConfig`](../../text-loader/interfaces/TextLoaderConfig.md)
- [`VideoLoaderConfig`](../../video-loader/interfaces/VideoLoaderConfig.md)

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L28)

相对 URL 基准目录

***

### fetch?

> `optional` **fetch?**: [`AssetFetch`](../../../asset-types/type-aliases/AssetFetch.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L29)

***

### headers?

> `optional` **headers?**: `HeadersInit`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L35)

***

### resolver?

> `optional` **resolver?**: [`AssetResolver`](../../../asset-loader/interfaces/AssetResolver.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L32)

依赖资产解析器（glTF 等需要）；普通 Loader 可省略

***

### retry?

> `optional` **retry?**: [`RetryPolicy`](../../../asset-types/interfaces/RetryPolicy.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L33)

***

### scheduler?

> `optional` **scheduler?**: [`AssetScheduler`](../../../asset-loader/interfaces/AssetScheduler.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L30)

***

### store?

> `optional` **store?**: [`AssetStore`](../../../core/asset-store-impl/classes/AssetStore.md)

Defined in: [src/asset/loaders/abstract-asset-loader.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L26)

共享缓存；默认 AssetStore.global

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/asset/loaders/abstract-asset-loader.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/abstract-asset-loader.ts#L34)
