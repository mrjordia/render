[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-loader](../README.md) / AssetScheduler

# Interface: AssetScheduler

Defined in: [src/asset/asset-loader.ts:24](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-loader.ts#L24)

资产加载调度器接口（并发 / 重试 / 取消）。

## Methods

### schedule()

> **schedule**\<`T`\>(`task`, `signal?`): `Promise`\<`T`\>

Defined in: [src/asset/asset-loader.ts:25](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-loader.ts#L25)

#### Type Parameters

##### T

`T`

#### Parameters

##### task

() => `Promise`\<`T`\>

##### signal?

`AbortSignal`

#### Returns

`Promise`\<`T`\>
