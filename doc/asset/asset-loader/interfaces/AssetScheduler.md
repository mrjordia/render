[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-loader](../README.md) / AssetScheduler

# Interface: AssetScheduler

Defined in: [src/asset/asset-loader.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L24)

资产加载调度器接口（并发 / 重试 / 取消）。

## Methods

### schedule()

> **schedule**\<`T`\>(`task`, `signal?`): `Promise`\<`T`\>

Defined in: [src/asset/asset-loader.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L25)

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
