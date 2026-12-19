[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/json-asset](../README.md) / JsonAsset

# Class: JsonAsset\<T\>

Defined in: [src/asset/assets/json-asset.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/json-asset.ts#L12)

JSON 资产：包装 `JSON.parse` 的结果（无 GPU / 媒体句柄）。

## Remarks

泛型 `T` 为解析后数据的类型，通过 [JsonAsset.data](#data) 读取。

## Extends

- [`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md)

## Type Parameters

### T

`T` = `unknown`

解析后的数据类型，默认 `unknown`

## Constructors

### Constructor

> **new JsonAsset**\<`T`\>(`data`): `JsonAsset`\<`T`\>

Defined in: [src/asset/assets/json-asset.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/json-asset.ts#L20)

#### Parameters

##### data

`T`

已解析的 JSON 数据

#### Returns

`JsonAsset`\<`T`\>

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

> `readonly` **assetType**: [`JSON`](../../../asset-types/enumerations/ASSET_TYPE.md#json) = `ASSET_TYPE.JSON`

Defined in: [src/asset/assets/json-asset.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/json-asset.ts#L14)

资产类型（固定为 `JSON`）。

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`assetType`](../../abstract-value-asset/classes/AbstractValueAsset.md#assettype)

## Accessors

### data

#### Get Signature

> **get** **data**(): `T`

Defined in: [src/asset/assets/json-asset.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/json-asset.ts#L29)

解析后的 JSON 数据。

##### Returns

`T`

资产持有的数据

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

Defined in: [src/asset/assets/json-asset.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/json-asset.ts#L32)

释放对数据的引用（置为 `undefined`）。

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
