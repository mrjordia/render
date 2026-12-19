[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/abstract-value-asset](../README.md) / AbstractValueAsset

# Abstract Class: AbstractValueAsset

Defined in: [src/asset/assets/abstract-value-asset.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L12)

轻量值资产基类（实现 [Asset](../../../asset-types/interfaces/Asset.md)）。

## Remarks

用于 Text / Json / Binary 这类没有 GPU / 媒体句柄的资产。
通过 `AssetStore` 加载时 `retain` / `release` 会被 Store 覆盖；
该类内部计数只用于直接 `new` / 无 Store 的简单场景。

## Extended by

- [`AudioAssetImpl`](../../audio-asset/classes/AudioAssetImpl.md)
- [`BinaryAsset`](../../binary-asset/classes/BinaryAsset.md)
- [`JsonAsset`](../../json-asset/classes/JsonAsset.md)
- [`TextAsset`](../../text-asset/classes/TextAsset.md)
- [`VideoAssetImpl`](../../video-asset/classes/VideoAssetImpl.md)

## Implements

- [`Asset`](../../../asset-types/interfaces/Asset.md)

## Constructors

### Constructor

> **new AbstractValueAsset**(): `AbstractValueAsset`

#### Returns

`AbstractValueAsset`

## Properties

### assetKey

> **assetKey**: `string` = `''`

Defined in: [src/asset/assets/abstract-value-asset.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L14)

资产唯一键（由 AssetStore 或调用方设置）。

#### Implementation of

[`Asset`](../../../asset-types/interfaces/Asset.md).[`assetKey`](../../../asset-types/interfaces/Asset.md#assetkey)

***

### assetType

> `abstract` `readonly` **assetType**: [`ASSET_TYPE`](../../../asset-types/enumerations/ASSET_TYPE.md)

Defined in: [src/asset/assets/abstract-value-asset.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L16)

资产类型（由子类固定）。

#### Implementation of

[`Asset`](../../../asset-types/interfaces/Asset.md).[`assetType`](../../../asset-types/interfaces/Asset.md#assettype)

## Accessors

### refCount

#### Get Signature

> **get** **refCount**(): `number`

Defined in: [src/asset/assets/abstract-value-asset.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L21)

当前引用计数。

##### Returns

`number`

## Methods

### destroy()

> `abstract` **destroy**(): `void`

Defined in: [src/asset/assets/abstract-value-asset.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L41)

释放资产内部资源（引用归零时调用）。

#### Returns

`void`

***

### release()

> **release**(): `void`

Defined in: [src/asset/assets/abstract-value-asset.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L35)

释放一次引用；计数归零时调用 [AbstractValueAsset.destroy](#destroy)。

#### Returns

`void`

#### Implementation of

[`Asset`](../../../asset-types/interfaces/Asset.md).[`release`](../../../asset-types/interfaces/Asset.md#release)

***

### retain()

> **retain**(): `this`

Defined in: [src/asset/assets/abstract-value-asset.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L27)

增加一次引用。

#### Returns

`this`

自身，支持链式调用

#### Implementation of

[`Asset`](../../../asset-types/interfaces/Asset.md).[`retain`](../../../asset-types/interfaces/Asset.md#retain)
