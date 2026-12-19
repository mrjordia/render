[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-store](../README.md) / IAssetStore

# Interface: IAssetStore

Defined in: [src/asset/core/asset-store.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L64)

双入口共享的缓存与引用计数核心。

重要约束：
- AssetLoader.load() 与 AssetSystem.load() 必须使用同一个 store 实例（默认 global）；
- 任何 Loader 不得自行维护 Map 缓存；
- acquire() 内部完成 in-flight Promise 去重，并给调用方 +1 引用。

## Methods

### acquire()

> **acquire**\<`T`\>(`key`, `factory`, `options?`): `Promise`\<`T`\>

Defined in: [src/asset/core/asset-store.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L67)

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md)

#### Parameters

##### key

`string`

##### factory

(`context`) => `Promise`\<`T`\>

##### options?

[`AssetStoreOptions`](AssetStoreOptions.md)\<`T`\>

#### Returns

`Promise`\<`T`\>

***

### configure()

> **configure**(`config`): `void`

Defined in: [src/asset/core/asset-store.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L65)

#### Parameters

##### config

[`AssetStoreConfig`](AssetStoreConfig.md)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/core/asset-store.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L94)

销毁全部条目；忽略引用计数

#### Returns

`void`

***

### entries()

> **entries**(): readonly [`AssetStoreEntrySnapshot`](AssetStoreEntrySnapshot.md)[]

Defined in: [src/asset/core/asset-store.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L88)

当前缓存条目快照

#### Returns

readonly [`AssetStoreEntrySnapshot`](AssetStoreEntrySnapshot.md)[]

***

### evict()

> **evict**(`key`): `void`

Defined in: [src/asset/core/asset-store.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L83)

强制移出缓存；引用未归零时先标记，归零后销毁

#### Parameters

##### key

`string`

#### Returns

`void`

***

### peek()

> **peek**\<`T`\>(`key`): `T` \| `null`

Defined in: [src/asset/core/asset-store.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L74)

查看已缓存资产，不增加引用

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md)

#### Parameters

##### key

`string`

#### Returns

`T` \| `null`

***

### recreate()

> **recreate**(`key`): `Promise`\<`void`\>

Defined in: [src/asset/core/asset-store.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L91)

设备丢失恢复等场景下重建单个条目

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

***

### release()

> **release**(`asset`): `void`

Defined in: [src/asset/core/asset-store.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L80)

释放一次引用；归零后按 idleReleaseMs 决定立即销毁或延迟销毁

#### Parameters

##### asset

[`Asset`](../../../asset-types/interfaces/Asset.md)

#### Returns

`void`

***

### retain()

> **retain**\<`T`\>(`asset`): `T`

Defined in: [src/asset/core/asset-store.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L77)

增加一次引用；用于 AssetScope / 生命周期包装

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md)

#### Parameters

##### asset

`T`

#### Returns

`T`

***

### stats()

> **stats**(): [`AssetSystemStats`](../../../asset-types/interfaces/AssetSystemStats.md)

Defined in: [src/asset/core/asset-store.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store.ts#L85)

#### Returns

[`AssetSystemStats`](../../../asset-types/interfaces/AssetSystemStats.md)
