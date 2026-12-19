[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-scope](../README.md) / AssetScope

# Interface: AssetScope

Defined in: [src/asset/asset-scope.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-scope.ts#L14)

资源作用域。

设计决策：AssetScope 位于共享核心层，统一入口与各类型 Loader 都能使用，
不依赖 AssetSystem，避免分散入口被迫引入全局门面。

引用规则：
- add(asset) 内部 retain；
- release() 逐个 release；
- release() 之后 scope 不可复用。

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/asset/asset-scope.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-scope.ts#L15)

***

### size

> `readonly` **size**: `number`

Defined in: [src/asset/asset-scope.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-scope.ts#L17)

当前持有的资产数量

## Methods

### add()

> **add**\<`T`\>(`asset`): `T`

Defined in: [src/asset/asset-scope.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-scope.ts#L18)

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../asset-types/interfaces/Asset.md)

#### Parameters

##### asset

`T`

#### Returns

`T`

***

### has()

> **has**(`asset`): `boolean`

Defined in: [src/asset/asset-scope.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-scope.ts#L20)

是否已持有该资产

#### Parameters

##### asset

[`Asset`](../../asset-types/interfaces/Asset.md)

#### Returns

`boolean`

***

### release()

> **release**(): `void`

Defined in: [src/asset/asset-scope.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-scope.ts#L23)

#### Returns

`void`

***

### remove()

> **remove**(`asset`): `void`

Defined in: [src/asset/asset-scope.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-scope.ts#L22)

释放并移除单个资产；未持有时为 no-op

#### Parameters

##### asset

[`Asset`](../../asset-types/interfaces/Asset.md)

#### Returns

`void`
