[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-system](../README.md) / AssetSystemConfig

# Interface: AssetSystemConfig

Defined in: [src/asset/asset-system.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L39)

统一入口配置。

这些配置只影响“编排层”（批量、调度、重试、进度、作用域）；
具体类型的解析参数仍由 AssetOptionsMap 决定。

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/asset-system.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L41)

相对资源根目录；未提供时使用 document.baseURI

***

### fetch?

> `optional` **fetch?**: [`AssetFetch`](../../asset-types/type-aliases/AssetFetch.md)

Defined in: [src/asset/asset-system.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L43)

自定义 fetch，便于测试或接入统一网络层

***

### idleReleaseMs?

> `optional` **idleReleaseMs?**: `number`

Defined in: [src/asset/asset-system.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L51)

引用归零后延迟销毁；默认 0（立即释放）

***

### imageFallback?

> `optional` **imageFallback?**: `"magenta"` \| `"reject"`

Defined in: [src/asset/asset-system.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L55)

图片加载失败兜底，默认 'magenta'

***

### maxConcurrent?

> `optional` **maxConcurrent?**: `number`

Defined in: [src/asset/asset-system.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L45)

全局并发上限，默认 6

***

### maxEntries?

> `optional` **maxEntries?**: `number`

Defined in: [src/asset/asset-system.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L53)

缓存条目上限；超过后优先淘汰空闲条目

***

### onError?

> `optional` **onError?**: (`error`) => `void`

Defined in: [src/asset/asset-system.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L59)

全局错误回调；Loader 的兜底策略仍优先执行

#### Parameters

##### error

[`AssetLoadError`](../../asset-error/classes/AssetLoadError.md)

#### Returns

`void`

***

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void`

Defined in: [src/asset/asset-system.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L57)

全局进度回调；批次级回调见 AssetPreloadOptions

#### Parameters

##### progress

[`AssetProgress`](../../asset-types/interfaces/AssetProgress.md)

#### Returns

`void`

***

### retry?

> `optional` **retry?**: [`RetryPolicy`](../../asset-types/interfaces/RetryPolicy.md)

Defined in: [src/asset/asset-system.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L47)

全局重试策略

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/asset/asset-system.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L49)

单次请求超时，默认不超时
