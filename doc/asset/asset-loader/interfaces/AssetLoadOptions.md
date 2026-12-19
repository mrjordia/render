[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-loader](../README.md) / AssetLoadOptions

# Interface: AssetLoadOptions

Defined in: [src/asset/asset-loader.ts:14](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-loader.ts#L14)

分散入口与统一入口共用的加载选项。

## Properties

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void`

Defined in: [src/asset/asset-loader.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-loader.ts#L16)

#### Parameters

##### progress

[`AssetProgress`](../../asset-types/interfaces/AssetProgress.md)

#### Returns

`void`

***

### retry?

> `optional` **retry?**: [`RetryPolicy`](../../asset-types/interfaces/RetryPolicy.md)

Defined in: [src/asset/asset-loader.ts:17](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-loader.ts#L17)

***

### scheduler?

> `optional` **scheduler?**: [`AssetScheduler`](AssetScheduler.md) \| `null`

Defined in: [src/asset/asset-loader.ts:20](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-loader.ts#L20)

传 null 可绕开全局并发队列

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/asset/asset-loader.ts:15](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-loader.ts#L15)

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/asset/asset-loader.ts:18](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-loader.ts#L18)
