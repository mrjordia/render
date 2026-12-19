[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-store](../README.md) / AssetStoreConfig

# Interface: AssetStoreConfig

Defined in: [src/asset/core/asset-store.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L12)

AssetStore 配置。

## Properties

### fetch?

> `optional` **fetch?**: [`AssetFetch`](../../../asset-types/type-aliases/AssetFetch.md)

Defined in: [src/asset/core/asset-store.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L18)

默认 fetch；供 AssetCreateContext 使用

***

### idleReleaseMs?

> `optional` **idleReleaseMs?**: `number`

Defined in: [src/asset/core/asset-store.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L14)

引用归零后延迟销毁；0 表示立即销毁

***

### maxEntries?

> `optional` **maxEntries?**: `number`

Defined in: [src/asset/core/asset-store.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L16)

条目上限，超过后优先淘汰空闲条目；0 表示不限制

***

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void`

Defined in: [src/asset/core/asset-store.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L24)

全局进度回调

#### Parameters

##### progress

[`AssetProgress`](../../../asset-types/interfaces/AssetProgress.md)

#### Returns

`void`

***

### resolver?

> `optional` **resolver?**: [`AssetResolver`](../../../asset-loader/interfaces/AssetResolver.md)

Defined in: [src/asset/core/asset-store.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L22)

默认依赖解析器；具体 Loader 可在 acquire 时覆盖

***

### scheduler?

> `optional` **scheduler?**: [`AssetScheduler`](../../../asset-loader/interfaces/AssetScheduler.md)

Defined in: [src/asset/core/asset-store.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L20)

默认调度器；供 AssetCreateContext 使用
