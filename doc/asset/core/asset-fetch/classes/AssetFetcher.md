[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [asset/core/asset-fetch](../README.md) / AssetFetcher

# Class: AssetFetcher

Defined in: [src/asset/core/asset-fetch.ts:151](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L151)

AssetFetch 默认实现。

`fetch` 属性符合 AssetFetch 契约；`request` / `arrayBuffer` 提供进度、
重试、超时与流式读取能力，供具体 Loader 使用。

## Constructors

### Constructor

> **new AssetFetcher**(`config?`): `AssetFetcher`

Defined in: [src/asset/core/asset-fetch.ts:159](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L159)

#### Parameters

##### config?

[`AssetFetchConfig`](../interfaces/AssetFetchConfig.md) = `{}`

#### Returns

`AssetFetcher`

## Properties

### fetch

> `readonly` **fetch**: [`AssetFetch`](../../../asset-types/type-aliases/AssetFetch.md)

Defined in: [src/asset/core/asset-fetch.ts:152](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L152)

## Methods

### arrayBuffer()

> **arrayBuffer**(`url`, `init?`): `Promise`\<`ArrayBuffer`\>

Defined in: [src/asset/core/asset-fetch.ts:223](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L223)

#### Parameters

##### url

`string`

##### init?

[`AssetFetchRequest`](../../../asset-types/interfaces/AssetFetchRequest.md) = `{}`

#### Returns

`Promise`\<`ArrayBuffer`\>

***

### json()

> **json**\<`T`\>(`url`, `init?`): `Promise`\<`T`\>

Defined in: [src/asset/core/asset-fetch.ts:233](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L233)

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### url

`string`

##### init?

[`AssetFetchRequest`](../../../asset-types/interfaces/AssetFetchRequest.md) = `{}`

#### Returns

`Promise`\<`T`\>

***

### readArrayBuffer()

> **readArrayBuffer**(`response`, `onProgress?`, `url?`): `Promise`\<`ArrayBuffer`\>

Defined in: [src/asset/core/asset-fetch.ts:242](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L242)

流式读取响应并上报字节进度。
body 不可用时退回 response.arrayBuffer()。

#### Parameters

##### response

`Response`

##### onProgress?

[`AssetFetchProgress`](../../../asset-types/type-aliases/AssetFetchProgress.md)

##### url?

`string` = `''`

#### Returns

`Promise`\<`ArrayBuffer`\>

***

### request()

> **request**(`url`, `init?`): `Promise`\<`Response`\>

Defined in: [src/asset/core/asset-fetch.ts:168](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L168)

#### Parameters

##### url

`string`

##### init?

[`AssetFetchRequest`](../../../asset-types/interfaces/AssetFetchRequest.md) = `{}`

#### Returns

`Promise`\<`Response`\>

***

### text()

> **text**(`url`, `init?`): `Promise`\<`string`\>

Defined in: [src/asset/core/asset-fetch.ts:228](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L228)

#### Parameters

##### url

`string`

##### init?

[`AssetFetchRequest`](../../../asset-types/interfaces/AssetFetchRequest.md) = `{}`

#### Returns

`Promise`\<`string`\>
