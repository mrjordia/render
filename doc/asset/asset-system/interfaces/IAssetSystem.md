[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-system](../README.md) / IAssetSystem

# Interface: IAssetSystem

Defined in: [src/asset/asset-system.ts:96](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L96)

实现原则：
- 不重复实现加载逻辑，全部委托给注册的 AssetLoader；
- 与分散入口共享同一个 AssetStore，保证同 key 同实例、引用计数一致；
- 只负责批量、进度、调度、作用域、策略覆盖与统计聚合。

## Methods

### configure()

> **configure**(`config`): `void`

Defined in: [src/asset/asset-system.ts:97](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L97)

#### Parameters

##### config

[`AssetSystemConfig`](AssetSystemConfig.md)

#### Returns

`void`

***

### createScope()

> **createScope**(`name`): [`AssetScope`](../../asset-scope/interfaces/AssetScope.md)

Defined in: [src/asset/asset-system.ts:164](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L164)

#### Parameters

##### name

`string`

#### Returns

[`AssetScope`](../../asset-scope/interfaces/AssetScope.md)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/asset-system.ts:172](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L172)

释放全部资产与作用域；不重置配置与已注册 Loader

#### Returns

`void`

***

### get()

> **get**\<`K`\>(`key`): [`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\] \| `null`

Defined in: [src/asset/asset-system.ts:155](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L155)

查看已缓存资产，不增加引用；不存在返回 null

#### Type Parameters

##### K

`K` *extends* [`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)

#### Parameters

##### key

`string`

#### Returns

[`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\] \| `null`

***

### load()

> **load**\<`K`\>(`descriptor`, `options?`): `Promise`\<[`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\]\>

Defined in: [src/asset/asset-system.ts:108](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L108)

类型化通用加载

#### Type Parameters

##### K

`K` *extends* [`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

##### options?

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\]\>

***

### loadAudio()

> **loadAudio**(`url`, `options?`, `request?`): `Promise`\<[`AudioAsset`](../../assets/audio-asset/interfaces/AudioAsset.md)\>

Defined in: [src/asset/asset-system.ts:138](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L138)

#### Parameters

##### url

`string`

##### options?

[`AudioAssetOptions`](../../asset-types/interfaces/AudioAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`AudioAsset`](../../assets/audio-asset/interfaces/AudioAsset.md)\>

***

### loadHdr()

> **loadHdr**(`url`, `options?`, `request?`): `Promise`\<[`HdrAsset`](../../assets/hdr-asset/type-aliases/HdrAsset.md)\>

Defined in: [src/asset/asset-system.ts:126](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L126)

HDR 环境贴图（.hdr / RGBE）

#### Parameters

##### url

`string`

##### options?

[`HdrAssetOptions`](../../asset-types/interfaces/HdrAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`HdrAsset`](../../assets/hdr-asset/type-aliases/HdrAsset.md)\>

***

### loadImage()

> **loadImage**(`url`, `options?`, `request?`): `Promise`\<[`ImageAsset`](../../assets/image-asset/type-aliases/ImageAsset.md)\>

Defined in: [src/asset/asset-system.ts:119](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L119)

#### Parameters

##### url

`string`

##### options?

[`ImageAssetOptions`](../../asset-types/interfaces/ImageAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`ImageAsset`](../../assets/image-asset/type-aliases/ImageAsset.md)\>

***

### loadModel()

> **loadModel**(`url`, `options?`, `request?`): `Promise`\<[`ModelAsset`](../../assets/model-asset/type-aliases/ModelAsset.md)\>

Defined in: [src/asset/asset-system.ts:113](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L113)

#### Parameters

##### url

`string`

##### options?

[`ModelAssetOptions`](../../asset-types/interfaces/ModelAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`ModelAsset`](../../assets/model-asset/type-aliases/ModelAsset.md)\>

***

### loadVideo()

> **loadVideo**(`url`, `options?`, `request?`): `Promise`\<[`VideoAsset`](../../assets/video-asset/interfaces/VideoAsset.md)\>

Defined in: [src/asset/asset-system.ts:132](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L132)

#### Parameters

##### url

`string`

##### options?

[`VideoAssetOptions`](../../asset-types/interfaces/VideoAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`VideoAsset`](../../assets/video-asset/interfaces/VideoAsset.md)\>

***

### preload()

> **preload**(`descriptors`, `options?`): `Promise`\<readonly [`Asset`](../../asset-types/interfaces/Asset.md)[]\>

Defined in: [src/asset/asset-system.ts:149](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L149)

批量预载。
- 提供 scope：引用由 scope 持有，返回值为借用引用；
- 未提供 scope：返回资产由调用方持有 +1 引用，需要逐个 release。

#### Parameters

##### descriptors

readonly [`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<[`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)\>[]

##### options?

[`AssetPreloadOptions`](AssetPreloadOptions.md)

#### Returns

`Promise`\<readonly [`Asset`](../../asset-types/interfaces/Asset.md)[]\>

***

### registerLoader()

> **registerLoader**\<`K`, `V`\>(`loader`): () => `void`

Defined in: [src/asset/asset-system.ts:103](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L103)

注册/覆盖某类型的 Loader。
返回注销函数；注销不会销毁已加载资产，只影响后续 load 解析。

#### Type Parameters

##### K

`K` *extends* [`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)

##### V

`V` *extends* [`Asset`](../../asset-types/interfaces/Asset.md)

#### Parameters

##### loader

[`AssetLoader`](../../asset-loader/interfaces/AssetLoader.md)\<`K`, `V`\>

#### Returns

() => `void`

***

### release()

> **release**(`asset`): `void`

Defined in: [src/asset/asset-system.ts:159](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L159)

#### Parameters

##### asset

[`Asset`](../../asset-types/interfaces/Asset.md)

#### Returns

`void`

***

### releaseByKey()

> **releaseByKey**(`key`): `void`

Defined in: [src/asset/asset-system.ts:162](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L162)

按缓存 key 释放；引用未归零时按 idle 策略处理

#### Parameters

##### key

`string`

#### Returns

`void`

***

### releaseScope()

> **releaseScope**(`scope`): `void`

Defined in: [src/asset/asset-system.ts:167](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L167)

支持按实例或名称释放

#### Parameters

##### scope

`string` \| [`AssetScope`](../../asset-scope/interfaces/AssetScope.md)

#### Returns

`void`

***

### retain()

> **retain**\<`T`\>(`asset`): `T`

Defined in: [src/asset/asset-system.ts:157](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L157)

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../asset-types/interfaces/Asset.md)

#### Parameters

##### asset

`T`

#### Returns

`T`

***

### stats()

> **stats**(): [`AssetSystemStats`](../../asset-types/interfaces/AssetSystemStats.md)

Defined in: [src/asset/asset-system.ts:169](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-system.ts#L169)

#### Returns

[`AssetSystemStats`](../../asset-types/interfaces/AssetSystemStats.md)
