[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [asset/assets/video-asset](../README.md) / VideoAssetImpl

# Class: VideoAssetImpl

Defined in: [src/asset/assets/video-asset.ts:39](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L39)

VideoAsset 默认实现。
播放/暂停事件驱动 requestVideoFrameCallback；不支持时回退 requestAnimationFrame。

## Extends

- [`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md)

## Implements

- [`VideoAsset`](../interfaces/VideoAsset.md)

## Constructors

### Constructor

> **new VideoAssetImpl**(`element`, `texture`, `options?`): `VideoAssetImpl`

Defined in: [src/asset/assets/video-asset.ts:54](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L54)

#### Parameters

##### element

`HTMLVideoElement`

##### texture

[`VideoTexture`](../../../../texture/video-texture/classes/VideoTexture.md)

##### options?

[`VideoAssetInitOptions`](../interfaces/VideoAssetInitOptions.md) = `{}`

#### Returns

`VideoAssetImpl`

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`constructor`](../../abstract-value-asset/classes/AbstractValueAsset.md#constructor)

## Properties

### assetKey

> **assetKey**: `string` = `''`

Defined in: [src/asset/assets/abstract-value-asset.ts:14](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/abstract-value-asset.ts#L14)

资产唯一键（由 AssetStore 或调用方设置）。

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`assetKey`](../interfaces/VideoAsset.md#assetkey)

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`assetKey`](../../abstract-value-asset/classes/AbstractValueAsset.md#assetkey)

***

### assetType

> `readonly` **assetType**: [`VIDEO`](../../../asset-types/enumerations/ASSET_TYPE.md#video) = `ASSET_TYPE.VIDEO`

Defined in: [src/asset/assets/video-asset.ts:40](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L40)

资产类型（由子类固定）。

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`assetType`](../interfaces/VideoAsset.md#assettype)

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`assetType`](../../abstract-value-asset/classes/AbstractValueAsset.md#assettype)

***

### autoUpdate

> `readonly` **autoUpdate**: `boolean`

Defined in: [src/asset/assets/video-asset.ts:43](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L43)

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`autoUpdate`](../interfaces/VideoAsset.md#autoupdate)

***

### element

> `readonly` **element**: `HTMLVideoElement`

Defined in: [src/asset/assets/video-asset.ts:41](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L41)

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`element`](../interfaces/VideoAsset.md#element)

***

### texture

> `readonly` **texture**: [`VideoTexture`](../../../../texture/video-texture/classes/VideoTexture.md)

Defined in: [src/asset/assets/video-asset.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L42)

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`texture`](../interfaces/VideoAsset.md#texture)

## Accessors

### playing

#### Get Signature

> **get** **playing**(): `boolean`

Defined in: [src/asset/assets/video-asset.ts:84](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L84)

##### Returns

`boolean`

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`playing`](../interfaces/VideoAsset.md#playing)

***

### refCount

#### Get Signature

> **get** **refCount**(): `number`

Defined in: [src/asset/assets/abstract-value-asset.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/abstract-value-asset.ts#L21)

当前引用计数。

##### Returns

`number`

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`refCount`](../../abstract-value-asset/classes/AbstractValueAsset.md#refcount)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/assets/video-asset.ts:164](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L164)

释放资产内部资源（引用归零时调用）。

#### Returns

`void`

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`destroy`](../../abstract-value-asset/classes/AbstractValueAsset.md#destroy)

***

### pause()

> **pause**(): `void`

Defined in: [src/asset/assets/video-asset.ts:95](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L95)

#### Returns

`void`

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`pause`](../interfaces/VideoAsset.md#pause)

***

### play()

> **play**(): `Promise`\<`void`\>

Defined in: [src/asset/assets/video-asset.ts:88](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L88)

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`play`](../interfaces/VideoAsset.md#play)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/asset/assets/video-asset.ts:116](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L116)

设备丢失/来源变化后重建 VideoTexture 的 GPU 资源。

#### Returns

`void`

***

### release()

> **release**(): `void`

Defined in: [src/asset/assets/abstract-value-asset.ts:35](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/abstract-value-asset.ts#L35)

释放一次引用；计数归零时调用 [AbstractValueAsset.destroy](../../abstract-value-asset/classes/AbstractValueAsset.md#destroy)。

#### Returns

`void`

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`release`](../interfaces/VideoAsset.md#release)

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`release`](../../abstract-value-asset/classes/AbstractValueAsset.md#release)

***

### retain()

> **retain**(): `this`

Defined in: [src/asset/assets/abstract-value-asset.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/abstract-value-asset.ts#L27)

增加一次引用。

#### Returns

`this`

自身，支持链式调用

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`retain`](../interfaces/VideoAsset.md#retain)

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`retain`](../../abstract-value-asset/classes/AbstractValueAsset.md#retain)

***

### seek()

> **seek**(`time`): `void`

Defined in: [src/asset/assets/video-asset.ts:102](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L102)

#### Parameters

##### time

`number`

#### Returns

`void`

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`seek`](../interfaces/VideoAsset.md#seek)

***

### setLoop()

> **setLoop**(`loop`): `void`

Defined in: [src/asset/assets/video-asset.ts:107](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L107)

#### Parameters

##### loop

`boolean`

#### Returns

`void`

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`setLoop`](../interfaces/VideoAsset.md#setloop)

***

### setMuted()

> **setMuted**(`muted`): `void`

Defined in: [src/asset/assets/video-asset.ts:111](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/assets/video-asset.ts#L111)

#### Parameters

##### muted

`boolean`

#### Returns

`void`

#### Implementation of

[`VideoAsset`](../interfaces/VideoAsset.md).[`setMuted`](../interfaces/VideoAsset.md#setmuted)
