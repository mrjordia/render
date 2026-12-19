[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-types](../README.md) / Asset

# Interface: Asset

Defined in: [src/asset/asset-types.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L78)

可加载资产的最小契约。
为避免与 AbstractResource.type 冲突，使用 assetType / assetKey。

设计决策：资产对象只承担“身份 + 引用计数”，
加载状态、revision 与统计由 AssetStore 条目维护，
避免与 AbstractResource.revision 语义混淆。

## Extended by

- [`AudioAsset`](../../assets/audio-asset/interfaces/AudioAsset.md)
- [`VideoAsset`](../../assets/video-asset/interfaces/VideoAsset.md)

## Properties

### assetKey

> `readonly` **assetKey**: `string`

Defined in: [src/asset/asset-types.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L79)

***

### assetType

> `readonly` **assetType**: [`ASSET_TYPE`](../enumerations/ASSET_TYPE.md)

Defined in: [src/asset/asset-types.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L80)

## Methods

### release()

> **release**(): `void`

Defined in: [src/asset/asset-types.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L82)

#### Returns

`void`

***

### retain()

> **retain**(): `this`

Defined in: [src/asset/asset-types.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L81)

#### Returns

`this`
