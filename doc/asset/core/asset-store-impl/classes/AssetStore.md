[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/asset-store-impl](../README.md) / AssetStore

# Class: AssetStore

Defined in: [src/asset/core/asset-store-impl.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L106)

AssetStore 默认实现（`IAssetStore` 的默认实现；全局单例见 `AssetStore.global`）。

## Remarks

缓存 key 由调用方（Loader / AssetSystem）通过 `buildAssetKey` 生成；
Store 本身不负责解析 URL 或加载资源，只负责：
- in-flight Promise 去重；
- 引用计数；
- idle / evict / destroy 生命周期；
- 统计与 entry 快照。

## Implements

- [`IAssetStore`](../../asset-store/interfaces/IAssetStore.md)

## Constructors

### Constructor

> **new AssetStore**(`config?`): `AssetStore`

Defined in: [src/asset/core/asset-store-impl.ts:127](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L127)

#### Parameters

##### config?

[`AssetStoreConfig`](../../asset-store/interfaces/AssetStoreConfig.md) = `{}`

#### Returns

`AssetStore`

## Accessors

### global

#### Get Signature

> **get** `static` **global**(): `AssetStore`

Defined in: [src/asset/core/asset-store-impl.ts:110](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L110)

全局单例（懒创建）。

##### Returns

`AssetStore`

## Methods

### acquire()

> **acquire**\<`T`\>(`key`, `factory`, `options?`): `Promise`\<`T`\>

Defined in: [src/asset/core/asset-store-impl.ts:161](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L161)

获取资产：命中缓存则复用并增加引用；否则通过 `factory` 创建（in-flight 去重）。

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md)

#### Parameters

##### key

`string`

缓存键（通常由 `buildAssetKey` 生成）

##### factory

(`context`) => `Promise`\<`T`\>

创建资产的工厂（接收加载上下文）

##### options?

[`AssetStoreOptions`](../../asset-store/interfaces/AssetStoreOptions.md)\<`T`\> = `{}`

缓存模式 / 取消信号 / 自定义 fetch / 销毁回调等

#### Returns

`Promise`\<`T`\>

解析为资产实例的 Promise

#### Remarks

`cache = NONE` 时不进入缓存、每次新建；`AUTO` / `KEEP_ALIVE` 命中缓存时复用。
传入已中止的 `signal` 会立即 reject。

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`acquire`](../../asset-store/interfaces/IAssetStore.md#acquire)

***

### configure()

> **configure**(`config`): `void`

Defined in: [src/asset/core/asset-store-impl.ts:140](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L140)

运行时更新空闲释放 / 条目上限配置（不影响已加载资产）。

#### Parameters

##### config

[`AssetStoreConfig`](../../asset-store/interfaces/AssetStoreConfig.md)

新的配置项（仅更新提供的字段）

#### Returns

`void`

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`configure`](../../asset-store/interfaces/IAssetStore.md#configure)

***

### debugPrintStats()

> **debugPrintStats**(): `void`

Defined in: [src/asset/core/asset-store-impl.ts:369](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L369)

在控制台打印统计与条目表格（调试用）。

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/core/asset-store-impl.ts:356](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L356)

销毁所有条目：中止在途加载并释放全部资产。

#### Returns

`void`

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`destroy`](../../asset-store/interfaces/IAssetStore.md#destroy)

***

### entries()

> **entries**(): readonly [`AssetStoreEntrySnapshot`](../../asset-store/interfaces/AssetStoreEntrySnapshot.md)[]

Defined in: [src/asset/core/asset-store-impl.ts:330](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L330)

所有缓存条目的快照（用于调试 / 监控面板）。

#### Returns

readonly [`AssetStoreEntrySnapshot`](../../asset-store/interfaces/AssetStoreEntrySnapshot.md)[]

条目快照数组

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`entries`](../../asset-store/interfaces/IAssetStore.md#entries)

***

### evict()

> **evict**(`key`): `void`

Defined in: [src/asset/core/asset-store-impl.ts:277](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L277)

主动移除缓存条目；若仍有引用则推迟到引用归零时销毁。

#### Parameters

##### key

`string`

缓存键

#### Returns

`void`

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`evict`](../../asset-store/interfaces/IAssetStore.md#evict)

***

### peek()

> **peek**\<`T`\>(`key`): `T` \| `null`

Defined in: [src/asset/core/asset-store-impl.ts:203](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L203)

只读查看已就绪的缓存资产（不增加引用，不触发加载）。

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md)

#### Parameters

##### key

`string`

缓存键

#### Returns

`T` \| `null`

已就绪 / 空闲状态的资产；不存在或未就绪返回 null

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`peek`](../../asset-store/interfaces/IAssetStore.md#peek)

***

### recreate()

> **recreate**(`key`): `Promise`\<`void`\>

Defined in: [src/asset/core/asset-store-impl.ts:349](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L349)

对指定条目执行设备恢复重建（仅当条目配置了 `recreate` 时生效）。

#### Parameters

##### key

`string`

缓存键

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`recreate`](../../asset-store/interfaces/IAssetStore.md#recreate)

***

### release()

> **release**(`asset`): `void`

Defined in: [src/asset/core/asset-store-impl.ts:240](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L240)

释放一次引用；计数归零后按缓存策略销毁 / 进入空闲计时。

#### Parameters

##### asset

[`Asset`](../../../asset-types/interfaces/Asset.md)

已由本 Store 登记的资产

#### Returns

`void`

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`release`](../../asset-store/interfaces/IAssetStore.md#release)

***

### retain()

> **retain**\<`T`\>(`asset`): `T`

Defined in: [src/asset/core/asset-store-impl.ts:218](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L218)

增加资产引用计数，并取消其空闲释放计时。

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../../asset-types/interfaces/Asset.md)

#### Parameters

##### asset

`T`

已由本 Store 登记的资产

#### Returns

`T`

传入的资产本身

#### Throws

资产已被释放时抛出

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`retain`](../../asset-store/interfaces/IAssetStore.md#retain)

***

### stats()

> **stats**(): [`AssetSystemStats`](../../../asset-types/interfaces/AssetSystemStats.md)

Defined in: [src/asset/core/asset-store-impl.ts:291](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/asset-store-impl.ts#L291)

统计快照（总数 / 加载中 / 就绪 / 失败 / 空闲 / 总字节数）。

#### Returns

[`AssetSystemStats`](../../../asset-types/interfaces/AssetSystemStats.md)

当前 Store 的统计信息

#### Implementation of

[`IAssetStore`](../../asset-store/interfaces/IAssetStore.md).[`stats`](../../asset-store/interfaces/IAssetStore.md#stats)
