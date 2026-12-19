[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/binary-asset](../README.md) / BinaryAsset

# Class: BinaryAsset

Defined in: [src/asset/assets/binary-asset.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/binary-asset.ts#L8)

二进制资产：包装一段原始 `ArrayBuffer`（无 GPU / 媒体句柄）。

## Extends

- [`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md)

## Constructors

### Constructor

> **new BinaryAsset**(`buffer`): `BinaryAsset`

Defined in: [src/asset/assets/binary-asset.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/binary-asset.ts#L16)

#### Parameters

##### buffer

`ArrayBuffer`

原始二进制数据

#### Returns

`BinaryAsset`

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`constructor`](../../abstract-value-asset/classes/AbstractValueAsset.md#constructor)

## Properties

### assetKey

> **assetKey**: `string` = `''`

Defined in: [src/asset/assets/abstract-value-asset.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L14)

资产唯一键（由 AssetStore 或调用方设置）。

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`assetKey`](../../abstract-value-asset/classes/AbstractValueAsset.md#assetkey)

***

### assetType

> `readonly` **assetType**: [`BINARY`](../../../asset-types/enumerations/ASSET_TYPE.md#binary) = `ASSET_TYPE.BINARY`

Defined in: [src/asset/assets/binary-asset.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/binary-asset.ts#L10)

资产类型（固定为 `BINARY`）。

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`assetType`](../../abstract-value-asset/classes/AbstractValueAsset.md#assettype)

## Accessors

### buffer

#### Get Signature

> **get** **buffer**(): `ArrayBuffer`

Defined in: [src/asset/assets/binary-asset.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/binary-asset.ts#L25)

原始二进制数据。

##### Returns

`ArrayBuffer`

资产持有的 `ArrayBuffer`

***

### byteLength

#### Get Signature

> **get** **byteLength**(): `number`

Defined in: [src/asset/assets/binary-asset.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/binary-asset.ts#L31)

数据字节长度。

##### Returns

`number`

字节数

***

### refCount

#### Get Signature

> **get** **refCount**(): `number`

Defined in: [src/asset/assets/abstract-value-asset.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L21)

当前引用计数。

##### Returns

`number`

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`refCount`](../../abstract-value-asset/classes/AbstractValueAsset.md#refcount)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/assets/binary-asset.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/binary-asset.ts#L34)

释放对数据的引用（置为空 `ArrayBuffer`）。

#### Returns

`void`

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`destroy`](../../abstract-value-asset/classes/AbstractValueAsset.md#destroy)

***

### release()

> **release**(): `void`

Defined in: [src/asset/assets/abstract-value-asset.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L35)

释放一次引用；计数归零时调用 [AbstractValueAsset.destroy](../../abstract-value-asset/classes/AbstractValueAsset.md#destroy)。

#### Returns

`void`

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`release`](../../abstract-value-asset/classes/AbstractValueAsset.md#release)

***

### retain()

> **retain**(): `this`

Defined in: [src/asset/assets/abstract-value-asset.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L27)

增加一次引用。

#### Returns

`this`

自身，支持链式调用

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`retain`](../../abstract-value-asset/classes/AbstractValueAsset.md#retain)
