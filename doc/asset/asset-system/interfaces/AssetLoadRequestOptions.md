[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-system](../README.md) / AssetLoadRequestOptions

# Interface: AssetLoadRequestOptions

Defined in: [src/asset/asset-system.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L68)

单次加载的引用选项。

默认 retain = true：调用方获得 +1 引用，使用完毕后必须 release。
retain = false 时必须提供 scope：引用由 scope 持有，返回值在 scope 释放后失效。

## Properties

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void`

Defined in: [src/asset/asset-system.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L75)

单次加载进度；与全局 onProgress 同时触发

#### Parameters

##### progress

[`AssetProgress`](../../asset-types/interfaces/AssetProgress.md)

#### Returns

`void`

***

### retain?

> `optional` **retain?**: `boolean`

Defined in: [src/asset/asset-system.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L73)

默认 true

***

### scope?

> `optional` **scope?**: [`AssetScope`](../../asset-scope/interfaces/AssetScope.md)

Defined in: [src/asset/asset-system.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L69)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/asset/asset-system.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-system.ts#L71)

覆盖全局 signal；多个 waiter 全部取消后才真正中断底层请求
