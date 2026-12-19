[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-types](../README.md) / AssetProgress

# Interface: AssetProgress

Defined in: [src/asset/asset-types.ts:207](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L207)

单个资产加载进度。

## Properties

### item?

> `optional` **item?**: `string`

Defined in: [src/asset/asset-types.ts:218](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L218)

当前子项，例如 glTF 内部图片名

***

### key

> **key**: `string`

Defined in: [src/asset/asset-types.ts:208](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L208)

***

### loaded

> **loaded**: `number`

Defined in: [src/asset/asset-types.ts:212](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L212)

已处理字节；无法统计时为 0

***

### phase

> **phase**: [`ASSET_LOAD_PHASE`](../enumerations/ASSET_LOAD_PHASE.md)

Defined in: [src/asset/asset-types.ts:210](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L210)

***

### ratio

> **ratio**: `number`

Defined in: [src/asset/asset-types.ts:216](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L216)

0~1；total 为 0 时由实现按条目进度计算

***

### total

> **total**: `number`

Defined in: [src/asset/asset-types.ts:214](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L214)

总字节；无法统计时为 0

***

### type

> **type**: [`ASSET_TYPE`](../enumerations/ASSET_TYPE.md)

Defined in: [src/asset/asset-types.ts:209](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L209)
