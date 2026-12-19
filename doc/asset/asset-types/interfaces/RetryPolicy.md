[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-types](../README.md) / RetryPolicy

# Interface: RetryPolicy

Defined in: [src/asset/asset-types.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L44)

重试策略。
默认只对网络错误与 5xx 重试；解析/解码错误不重试。

## Properties

### attempts

> **attempts**: `number`

Defined in: [src/asset/asset-types.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L46)

总尝试次数（含首次），至少 1

***

### backoff?

> `optional` **backoff?**: `number`

Defined in: [src/asset/asset-types.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L50)

每次重试的延迟倍数，默认 1

***

### delayMs

> **delayMs**: `number`

Defined in: [src/asset/asset-types.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L48)

首次重试延迟，毫秒

***

### shouldRetry?

> `optional` **shouldRetry?**: (`error`, `attempt`) => `boolean`

Defined in: [src/asset/asset-types.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L52)

自定义是否重试；返回 false 时立即抛出/返回

#### Parameters

##### error

`unknown`

##### attempt

`number`

#### Returns

`boolean`
