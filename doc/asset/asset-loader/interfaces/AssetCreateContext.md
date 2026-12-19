[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-loader](../README.md) / AssetCreateContext

# Interface: AssetCreateContext

Defined in: [src/asset/asset-loader.ts:29](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-loader.ts#L29)

Loader 创建资产时拿到的上下文。

## Properties

### fetch

> `readonly` **fetch**: [`AssetFetch`](../../asset-types/type-aliases/AssetFetch.md)

Defined in: [src/asset/asset-loader.ts:31](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-loader.ts#L31)

***

### resolver

> `readonly` **resolver**: [`AssetResolver`](AssetResolver.md)

Defined in: [src/asset/asset-loader.ts:33](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-loader.ts#L33)

***

### scheduler

> `readonly` **scheduler**: [`AssetScheduler`](AssetScheduler.md)

Defined in: [src/asset/asset-loader.ts:32](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-loader.ts#L32)

***

### signal

> `readonly` **signal**: `AbortSignal`

Defined in: [src/asset/asset-loader.ts:30](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-loader.ts#L30)

## Methods

### report()

> **report**(`progress`): `void`

Defined in: [src/asset/asset-loader.ts:35](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-loader.ts#L35)

上报子阶段进度；key/type 由 AssetStore 补齐

#### Parameters

##### progress

`Omit`\<[`AssetProgress`](../../asset-types/interfaces/AssetProgress.md), `"key"` \| `"type"`\>

#### Returns

`void`
