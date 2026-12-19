[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [asset/core/asset-fetch](../README.md) / readResponseArrayBuffer

# Function: readResponseArrayBuffer()

> **readResponseArrayBuffer**(`response`, `onProgress?`, `url?`): `Promise`\<`ArrayBuffer`\>

Defined in: [src/asset/core/asset-fetch.ts:56](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/core/asset-fetch.ts#L56)

读取 Response 并上报字节进度。
供 AssetFetcher 与 Loader 复用。

## Parameters

### response

`Response`

### onProgress?

[`AssetFetchProgress`](../../../asset-types/type-aliases/AssetFetchProgress.md)

### url?

`string` = `''`

## Returns

`Promise`\<`ArrayBuffer`\>
