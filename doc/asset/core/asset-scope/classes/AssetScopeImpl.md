[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-scope](../README.md) / AssetScopeImpl

# Class: AssetScopeImpl

Defined in: [src/asset/core/asset-scope.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scope.ts#L8)

AssetScope 的默认实现。
统一入口与分散入口共用；释放顺序为后进先出，单个资产失败不影响其余资产。

## Implements

- [`AssetScope`](../../../asset-scope/interfaces/AssetScope.md)

## Constructors

### Constructor

> **new AssetScopeImpl**(`name`): `AssetScopeImpl`

Defined in: [src/asset/core/asset-scope.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scope.ts#L12)

#### Parameters

##### name

`string`

#### Returns

`AssetScopeImpl`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/asset/core/asset-scope.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scope.ts#L12)

#### Implementation of

[`AssetScope`](../../../asset-scope/interfaces/AssetScope.md).[`name`](../../../asset-scope/interfaces/AssetScope.md#name)

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: [src/asset/core/asset-scope.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scope.ts#L14)

当前持有的资产数量

##### Returns

`number`

当前持有的资产数量

#### Implementation of

[`AssetScope`](../../../asset-scope/interfaces/AssetScope.md).[`size`](../../../asset-scope/interfaces/AssetScope.md#size)

## Methods

### add()

> **add**\<`T`\>(`asset`): `T`

Defined in: [src/asset/core/asset-scope.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scope.ts#L16)

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md)

#### Parameters

##### asset

`T`

#### Returns

`T`

#### Implementation of

[`AssetScope`](../../../asset-scope/interfaces/AssetScope.md).[`add`](../../../asset-scope/interfaces/AssetScope.md#add)

***

### has()

> **has**(`asset`): `boolean`

Defined in: [src/asset/core/asset-scope.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scope.ts#L25)

是否已持有该资产

#### Parameters

##### asset

[`Asset`](../../../asset-types/interfaces/Asset.md)

#### Returns

`boolean`

#### Implementation of

[`AssetScope`](../../../asset-scope/interfaces/AssetScope.md).[`has`](../../../asset-scope/interfaces/AssetScope.md#has)

***

### release()

> **release**(): `void`

Defined in: [src/asset/core/asset-scope.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scope.ts#L36)

#### Returns

`void`

#### Implementation of

[`AssetScope`](../../../asset-scope/interfaces/AssetScope.md).[`release`](../../../asset-scope/interfaces/AssetScope.md#release)

***

### remove()

> **remove**(`asset`): `void`

Defined in: [src/asset/core/asset-scope.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-scope.ts#L29)

释放并移除单个资产；未持有时为 no-op

#### Parameters

##### asset

[`Asset`](../../../asset-types/interfaces/Asset.md)

#### Returns

`void`

#### Implementation of

[`AssetScope`](../../../asset-scope/interfaces/AssetScope.md).[`remove`](../../../asset-scope/interfaces/AssetScope.md#remove)
