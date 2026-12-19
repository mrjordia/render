[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-system](../README.md) / AssetPreloadOptions

# Interface: AssetPreloadOptions

Defined in: [src/asset/asset-system.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L79)

资产预加载选项。

## Extends

- `Omit`\<[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md), `"onProgress"`\>

## Properties

### failFast?

> `optional` **failFast?**: `boolean`

Defined in: [src/asset/asset-system.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L87)

遇到第一个失败是否立即结束；默认 false（继续加载其余条目）

***

### onAssetProgress?

> `optional` **onAssetProgress?**: (`progress`) => `void`

Defined in: [src/asset/asset-system.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L83)

单条资产进度

#### Parameters

##### progress

[`AssetProgress`](../../asset-types/interfaces/AssetProgress.md)

#### Returns

`void`

***

### onError?

> `optional` **onError?**: (`error`, `descriptor`) => `void`

Defined in: [src/asset/asset-system.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L85)

单条失败回调；failFast=false 时用于收集错误

#### Parameters

##### error

[`AssetLoadError`](../../asset-error/classes/AssetLoadError.md)

##### descriptor

[`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)

#### Returns

`void`

***

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void`

Defined in: [src/asset/asset-system.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L81)

批次进度；与全局 onProgress 可同时存在

#### Parameters

##### progress

[`AssetBatchProgress`](../../asset-types/interfaces/AssetBatchProgress.md)

#### Returns

`void`

***

### retain?

> `optional` **retain?**: `boolean`

Defined in: [src/asset/asset-system.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L73)

默认 true

#### Inherited from

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md).[`retain`](AssetLoadRequestOptions.md#retain)

***

### scope?

> `optional` **scope?**: [`AssetScope`](../../asset-scope/interfaces/AssetScope.md)

Defined in: [src/asset/asset-system.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L69)

#### Inherited from

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md).[`scope`](AssetLoadRequestOptions.md#scope)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/asset/asset-system.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L71)

覆盖全局 signal；多个 waiter 全部取消后才真正中断底层请求

#### Inherited from

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md).[`signal`](AssetLoadRequestOptions.md#signal)
