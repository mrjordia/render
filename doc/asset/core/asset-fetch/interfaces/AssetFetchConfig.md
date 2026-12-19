[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-fetch](../README.md) / AssetFetchConfig

# Interface: AssetFetchConfig

Defined in: [src/asset/core/asset-fetch.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-fetch.ts#L11)

AssetFetch 配置（baseUrl / 重试 / 超时等）。

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/core/asset-fetch.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-fetch.ts#L13)

相对 URL 的基准目录

***

### fetchImpl?

> `optional` **fetchImpl?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Defined in: [src/asset/core/asset-fetch.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-fetch.ts#L15)

可注入的 fetch 实现，便于测试或接入统一网络层

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`URL` \| `RequestInfo`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`string` \| `URL` \| `Request`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

***

### headers?

> `optional` **headers?**: `HeadersInit`

Defined in: [src/asset/core/asset-fetch.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-fetch.ts#L21)

默认请求头

***

### retry?

> `optional` **retry?**: [`RetryPolicy`](../../../asset-types/interfaces/RetryPolicy.md)

Defined in: [src/asset/core/asset-fetch.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-fetch.ts#L17)

默认重试策略

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/asset/core/asset-fetch.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-fetch.ts#L19)

默认超时，毫秒；0 表示不超时
