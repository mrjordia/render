[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-system](../README.md) / AssetSystem

# Class: AssetSystem

Defined in: [src/asset/asset-system.ts:184](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L184)

统一入口默认实现。

缓存与引用计数由 AssetStore.global 提供；AssetSystem 只负责：
- Loader 注册与类型路由；
- 批量预载、进度、作用域；
- 错误归一化与统计聚合；
- 配置下发到各 Loader。

## Implements

- [`IAssetSystem`](../interfaces/IAssetSystem.md)

## Constructors

### Constructor

> **new AssetSystem**(`config?`): `AssetSystem`

Defined in: [src/asset/asset-system.ts:200](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L200)

#### Parameters

##### config?

[`AssetSystemConfig`](../interfaces/AssetSystemConfig.md) = `{}`

#### Returns

`AssetSystem`

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `AssetSystem`

Defined in: [src/asset/asset-system.ts:187](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L187)

##### Returns

`AssetSystem`

## Methods

### configure()

> **configure**(`config`): `void`

Defined in: [src/asset/asset-system.ts:204](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L204)

#### Parameters

##### config

[`AssetSystemConfig`](../interfaces/AssetSystemConfig.md)

#### Returns

`void`

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`configure`](../interfaces/IAssetSystem.md#configure)

***

### createScope()

> **createScope**(`name`): [`AssetScope`](../../asset-scope/interfaces/AssetScope.md)

Defined in: [src/asset/asset-system.ts:408](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L408)

#### Parameters

##### name

`string`

#### Returns

[`AssetScope`](../../asset-scope/interfaces/AssetScope.md)

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`createScope`](../interfaces/IAssetSystem.md#createscope)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/asset-system.ts:435](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L435)

释放全部资产与作用域；不重置配置与已注册 Loader

#### Returns

`void`

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`destroy`](../interfaces/IAssetSystem.md#destroy)

***

### get()

> **get**\<`K`\>(`key`): [`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\] \| `null`

Defined in: [src/asset/asset-system.ts:392](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L392)

查看已缓存资产，不增加引用；不存在返回 null

#### Type Parameters

##### K

`K` *extends* [`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)

#### Parameters

##### key

`string`

#### Returns

[`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\] \| `null`

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`get`](../interfaces/IAssetSystem.md#get)

***

### load()

> **load**\<`K`\>(`descriptor`, `request?`): `Promise`\<[`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\]\>

Defined in: [src/asset/asset-system.ts:241](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L241)

类型化通用加载

#### Type Parameters

##### K

`K` *extends* [`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)

#### Parameters

##### descriptor

[`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<`K`\>

##### request?

[`AssetLoadRequestOptions`](../interfaces/AssetLoadRequestOptions.md) = `{}`

#### Returns

`Promise`\<[`AssetValueMap`](../../assets/interfaces/AssetValueMap.md)\[`K`\]\>

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`load`](../interfaces/IAssetSystem.md#load)

***

### loadAudio()

> **loadAudio**(`url`, `options?`, `request?`): `Promise`\<[`AudioAsset`](../../assets/audio-asset/interfaces/AudioAsset.md)\>

Defined in: [src/asset/asset-system.ts:330](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L330)

#### Parameters

##### url

`string`

##### options?

[`AudioAssetOptions`](../../asset-types/interfaces/AudioAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](../interfaces/AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`AudioAsset`](../../assets/audio-asset/interfaces/AudioAsset.md)\>

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`loadAudio`](../interfaces/IAssetSystem.md#loadaudio)

***

### loadHdr()

> **loadHdr**(`url`, `options?`, `request?`): `Promise`\<[`HdrAsset`](../../assets/hdr-asset/type-aliases/HdrAsset.md)\>

Defined in: [src/asset/asset-system.ts:322](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L322)

HDR 环境贴图（.hdr / RGBE）

#### Parameters

##### url

`string`

##### options?

[`HdrAssetOptions`](../../asset-types/interfaces/HdrAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](../interfaces/AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`HdrAsset`](../../assets/hdr-asset/type-aliases/HdrAsset.md)\>

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`loadHdr`](../interfaces/IAssetSystem.md#loadhdr)

***

### loadImage()

> **loadImage**(`url`, `options?`, `request?`): `Promise`\<[`ImageAsset`](../../assets/image-asset/type-aliases/ImageAsset.md)\>

Defined in: [src/asset/asset-system.ts:306](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L306)

#### Parameters

##### url

`string`

##### options?

[`ImageAssetOptions`](../../asset-types/interfaces/ImageAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](../interfaces/AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`ImageAsset`](../../assets/image-asset/type-aliases/ImageAsset.md)\>

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`loadImage`](../interfaces/IAssetSystem.md#loadimage)

***

### loadModel()

> **loadModel**(`url`, `options?`, `request?`): `Promise`\<[`ModelAsset`](../../assets/model-asset/type-aliases/ModelAsset.md)\>

Defined in: [src/asset/asset-system.ts:298](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L298)

#### Parameters

##### url

`string`

##### options?

[`ModelAssetOptions`](../../asset-types/interfaces/ModelAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](../interfaces/AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`ModelAsset`](../../assets/model-asset/type-aliases/ModelAsset.md)\>

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`loadModel`](../interfaces/IAssetSystem.md#loadmodel)

***

### loadVideo()

> **loadVideo**(`url`, `options?`, `request?`): `Promise`\<[`VideoAsset`](../../assets/video-asset/interfaces/VideoAsset.md)\>

Defined in: [src/asset/asset-system.ts:314](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L314)

#### Parameters

##### url

`string`

##### options?

[`VideoAssetOptions`](../../asset-types/interfaces/VideoAssetOptions.md)

##### request?

[`AssetLoadRequestOptions`](../interfaces/AssetLoadRequestOptions.md)

#### Returns

`Promise`\<[`VideoAsset`](../../assets/video-asset/interfaces/VideoAsset.md)\>

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`loadVideo`](../interfaces/IAssetSystem.md#loadvideo)

***

### preload()

> **preload**(`descriptors`, `options?`): `Promise`\<readonly [`Asset`](../../asset-types/interfaces/Asset.md)[]\>

Defined in: [src/asset/asset-system.ts:338](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L338)

批量预载。
- 提供 scope：引用由 scope 持有，返回值为借用引用；
- 未提供 scope：返回资产由调用方持有 +1 引用，需要逐个 release。

#### Parameters

##### descriptors

readonly [`AssetDescriptor`](../../asset-types/interfaces/AssetDescriptor.md)\<[`ASSET_TYPE`](../../asset-types/enumerations/ASSET_TYPE.md)\>[]

##### options?

[`AssetPreloadOptions`](../interfaces/AssetPreloadOptions.md) = `{}`

#### Returns

`Promise`\<readonly [`Asset`](../../asset-types/interfaces/Asset.md)[]\>

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`preload`](../interfaces/IAssetSystem.md#preload)

***

### registerLoader()

> **registerLoader**\<`K`, `V`\>(`loader`): () => `void`

Defined in: [src/asset/asset-system.ts:225](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L225)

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

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`registerLoader`](../interfaces/IAssetSystem.md#registerloader)

***

### release()

> **release**(`asset`): `void`

Defined in: [src/asset/asset-system.ts:400](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L400)

#### Parameters

##### asset

[`Asset`](../../asset-types/interfaces/Asset.md)

#### Returns

`void`

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`release`](../interfaces/IAssetSystem.md#release)

***

### releaseByKey()

> **releaseByKey**(`key`): `void`

Defined in: [src/asset/asset-system.ts:404](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L404)

按缓存 key 释放；引用未归零时按 idle 策略处理

#### Parameters

##### key

`string`

#### Returns

`void`

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`releaseByKey`](../interfaces/IAssetSystem.md#releasebykey)

***

### releaseScope()

> **releaseScope**(`scope`): `void`

Defined in: [src/asset/asset-system.ts:417](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L417)

支持按实例或名称释放

#### Parameters

##### scope

`string` \| [`AssetScope`](../../asset-scope/interfaces/AssetScope.md)

#### Returns

`void`

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`releaseScope`](../interfaces/IAssetSystem.md#releasescope)

***

### retain()

> **retain**\<`T`\>(`asset`): `T`

Defined in: [src/asset/asset-system.ts:396](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L396)

#### Type Parameters

##### T

`T` *extends* [`Asset`](../../asset-types/interfaces/Asset.md)

#### Parameters

##### asset

`T`

#### Returns

`T`

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`retain`](../interfaces/IAssetSystem.md#retain)

***

### stats()

> **stats**(): [`AssetSystemStats`](../../asset-types/interfaces/AssetSystemStats.md)

Defined in: [src/asset/asset-system.ts:431](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/asset/asset-system.ts#L431)

#### Returns

[`AssetSystemStats`](../../asset-types/interfaces/AssetSystemStats.md)

#### Implementation of

[`IAssetSystem`](../interfaces/IAssetSystem.md).[`stats`](../interfaces/IAssetSystem.md#stats)
