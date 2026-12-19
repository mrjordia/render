[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-loader](../README.md) / AssetProvider

# Interface: AssetProvider\<K, V\>

Defined in: [src/asset/asset-loader.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L52)

每个类型 Loader 需要实现的纯创建逻辑，不包含缓存语义。

## Extended by

- [`AssetLoader`](AssetLoader.md)

## Type Parameters

### K

`K` *extends* [`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)

### V

`V` *extends* [`Asset`](../../asset-types/interfaces/Asset.md)

## Properties

### extensions?

> `readonly` `optional` **extensions?**: readonly `string`[]

Defined in: [src/asset/asset-loader.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L55)

可处理的扩展名；供 AssetSystem 按 URL 推断 Loader

***

### mimeTypes?

> `readonly` `optional` **mimeTypes?**: readonly `string`[]

Defined in: [src/asset/asset-loader.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L57)

可处理的 MIME；供 AssetSystem 按响应/扩展名推断 Loader

***

### type

> `readonly` **type**: `K`

Defined in: [src/asset/asset-loader.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L53)

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/asset-loader.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L58)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

#### Returns

`boolean`

***

### create()

> **create**(`descriptor`, `ctx`): `Promise`\<`V`\>

Defined in: [src/asset/asset-loader.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L59)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

##### ctx

[`AssetCreateContext`](AssetCreateContext.md)

#### Returns

`Promise`\<`V`\>

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/asset-loader.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L60)

#### Parameters

##### asset

`V`

#### Returns

`void`

***

### recreate()?

> `optional` **recreate**(`asset`): `void` \| `Promise`\<`void`\>

Defined in: [src/asset/asset-loader.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L61)

#### Parameters

##### asset

`V`

#### Returns

`void` \| `Promise`\<`void`\>
