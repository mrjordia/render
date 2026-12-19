[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-types](../README.md) / AssetFetchRequest

# Interface: AssetFetchRequest

Defined in: [src/asset/asset-types.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L59)

AssetFetch 的请求扩展；自定义字段不会传给原生 fetch

## Extends

- `RequestInit`

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/asset-types.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L64)

覆盖 AssetFetcher 的 baseUrl

***

### body?

> `optional` **body?**: `BodyInit` \| `null`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2041

A BodyInit object or null to set request's body.

#### Inherited from

`RequestInit.body`

***

### cache?

> `optional` **cache?**: `RequestCache`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2043

A string indicating how the request will interact with the browser's cache to set request's cache.

#### Inherited from

`RequestInit.cache`

***

### credentials?

> `optional` **credentials?**: `RequestCredentials`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2045

A string indicating whether credentials will be sent with the request always, never, or only when sent to a same-origin URL. Sets request's credentials.

#### Inherited from

`RequestInit.credentials`

***

### headers?

> `optional` **headers?**: `HeadersInit`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2047

A Headers object, an object literal, or an array of two-item arrays to set request's headers.

#### Inherited from

`RequestInit.headers`

***

### integrity?

> `optional` **integrity?**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2049

A cryptographic hash of the resource to be fetched by request. Sets request's integrity.

#### Inherited from

`RequestInit.integrity`

***

### keepalive?

> `optional` **keepalive?**: `boolean`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2051

A boolean to set request's keepalive.

#### Inherited from

`RequestInit.keepalive`

***

### method?

> `optional` **method?**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2053

A string to set request's method.

#### Inherited from

`RequestInit.method`

***

### mode?

> `optional` **mode?**: `RequestMode`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2055

A string to indicate whether the request will use CORS, or will be restricted to same-origin URLs. Sets request's mode.

#### Inherited from

`RequestInit.mode`

***

### onProgress?

> `optional` **onProgress?**: [`AssetFetchProgress`](../type-aliases/AssetFetchProgress.md)

Defined in: [src/asset/asset-types.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L60)

***

### priority?

> `optional` **priority?**: `RequestPriority`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2056

#### Inherited from

`RequestInit.priority`

***

### redirect?

> `optional` **redirect?**: `RequestRedirect`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2058

A string indicating whether request follows redirects, results in an error upon encountering a redirect, or returns the redirect (in an opaque fashion). Sets request's redirect.

#### Inherited from

`RequestInit.redirect`

***

### referrer?

> `optional` **referrer?**: `string`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2060

A string whose value is a same-origin URL, "about:client", or the empty string, to set request's referrer.

#### Inherited from

`RequestInit.referrer`

***

### referrerPolicy?

> `optional` **referrerPolicy?**: `ReferrerPolicy`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2062

A referrer policy to set request's referrerPolicy.

#### Inherited from

`RequestInit.referrerPolicy`

***

### retry?

> `optional` **retry?**: [`RetryPolicy`](RetryPolicy.md)

Defined in: [src/asset/asset-types.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L61)

***

### signal?

> `optional` **signal?**: `AbortSignal` \| `null`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2064

An AbortSignal to set request's signal.

#### Inherited from

`RequestInit.signal`

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/asset/asset-types.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L62)

***

### window?

> `optional` **window?**: `null`

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2066

Can only be null. Used to disassociate request from any Window.

#### Inherited from

`RequestInit.window`
