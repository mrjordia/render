[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-loader](../README.md) / AssetLoader

# Interface: AssetLoader\<K, V\>

Defined in: [src/asset/asset-loader.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L68)

分散入口：带缓存与引用计数。
实现类必须通过 AssetStore 获取/释放资产，不得自行维护缓存 Map。

## Extends

- [`AssetProvider`](AssetProvider.md)\<`K`, `V`\>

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

#### Inherited from

[`AssetProvider`](AssetProvider.md).[`extensions`](AssetProvider.md#extensions)

***

### mimeTypes?

> `readonly` `optional` **mimeTypes?**: readonly `string`[]

Defined in: [src/asset/asset-loader.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L57)

可处理的 MIME；供 AssetSystem 按响应/扩展名推断 Loader

#### Inherited from

[`AssetProvider`](AssetProvider.md).[`mimeTypes`](AssetProvider.md#mimetypes)

***

### type

> `readonly` **type**: `K`

Defined in: [src/asset/asset-loader.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L53)

#### Inherited from

[`AssetProvider`](AssetProvider.md).[`type`](AssetProvider.md#type)

## Methods

### canLoad()

> **canLoad**(`descriptor`): `boolean`

Defined in: [src/asset/asset-loader.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L58)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

#### Returns

`boolean`

#### Inherited from

[`AssetProvider`](AssetProvider.md).[`canLoad`](AssetProvider.md#canload)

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

#### Inherited from

[`AssetProvider`](AssetProvider.md).[`create`](AssetProvider.md#create)

***

### destroy()

> **destroy**(`asset`): `void`

Defined in: [src/asset/asset-loader.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L60)

#### Parameters

##### asset

`V`

#### Returns

`void`

#### Inherited from

[`AssetProvider`](AssetProvider.md).[`destroy`](AssetProvider.md#destroy)

***

### load()

> **load**(`descriptor`, `options?`): `Promise`\<`V`\>

Defined in: [src/asset/asset-loader.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L70)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

##### options?

[`AssetLoadOptions`](AssetLoadOptions.md)

#### Returns

`Promise`\<`V`\>

***

### peek()

> **peek**(`key`): `V` \| `null`

Defined in: [src/asset/asset-loader.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L72)

已缓存的资产；没有则返回 null，不增加引用

#### Parameters

##### key

`string`

#### Returns

`V` \| `null`

***

### recreate()?

> `optional` **recreate**(`asset`): `void` \| `Promise`\<`void`\>

Defined in: [src/asset/asset-loader.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-loader.ts#L61)

#### Parameters

##### asset

`V`

#### Returns

`void` \| `Promise`\<`void`\>

#### Inherited from

[`AssetProvider`](AssetProvider.md).[`recreate`](AssetProvider.md#recreate)
