[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/audio-asset](../README.md) / AudioAssetImpl

# Class: AudioAssetImpl

Defined in: [src/asset/assets/audio-asset.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L58)

AudioAsset 默认实现。

- 解码模式：持有 AudioBuffer，每次 play 创建独立的 AudioBufferSourceNode；
- 流式模式：持有 HTMLAudioElement，play 创建 MediaElementPlayback；
- play() 内部 retain，播放结束/stop 时 release。

## Extends

- [`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md)

## Implements

- [`AudioAsset`](../interfaces/AudioAsset.md)

## Properties

### assetKey

> **assetKey**: `string` = `''`

Defined in: [src/asset/assets/abstract-value-asset.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L14)

资产唯一键（由 AssetStore 或调用方设置）。

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`assetKey`](../interfaces/AudioAsset.md#assetkey)

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`assetKey`](../../abstract-value-asset/classes/AbstractValueAsset.md#assetkey)

***

### assetType

> `readonly` **assetType**: [`AUDIO`](../../../asset-types/enumerations/ASSET_TYPE.md#audio) = `ASSET_TYPE.AUDIO`

Defined in: [src/asset/assets/audio-asset.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L59)

资产类型（由子类固定）。

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`assetType`](../interfaces/AudioAsset.md#assettype)

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`assetType`](../../abstract-value-asset/classes/AbstractValueAsset.md#assettype)

## Accessors

### buffer

#### Get Signature

> **get** **buffer**(): `AudioBuffer` \| `null`

Defined in: [src/asset/assets/audio-asset.ts:110](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L110)

解码模式下的 PCM 数据；流式模式为 null

##### Returns

`AudioBuffer` \| `null`

解码模式下的 PCM 数据；流式模式为 null

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`buffer`](../interfaces/AudioAsset.md#buffer)

***

### channels

#### Get Signature

> **get** **channels**(): `number`

Defined in: [src/asset/assets/audio-asset.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L106)

##### Returns

`number`

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`channels`](../interfaces/AudioAsset.md#channels)

***

### duration

#### Get Signature

> **get** **duration**(): `number`

Defined in: [src/asset/assets/audio-asset.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L94)

##### Returns

`number`

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`duration`](../interfaces/AudioAsset.md#duration)

***

### element

#### Get Signature

> **get** **element**(): `HTMLAudioElement` \| `null`

Defined in: [src/asset/assets/audio-asset.ts:114](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L114)

流式模式下的媒体元素；解码模式为 null

##### Returns

`HTMLAudioElement` \| `null`

流式模式下的媒体元素；解码模式为 null

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`element`](../interfaces/AudioAsset.md#element)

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

***

### sampleRate

#### Get Signature

> **get** **sampleRate**(): `number`

Defined in: [src/asset/assets/audio-asset.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L102)

##### Returns

`number`

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`sampleRate`](../interfaces/AudioAsset.md#samplerate)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/assets/audio-asset.ts:172](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L172)

释放资产内部资源（引用归零时调用）。

#### Returns

`void`

#### Overrides

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`destroy`](../../abstract-value-asset/classes/AbstractValueAsset.md#destroy)

***

### play()

> **play**(`options?`): [`AudioPlayback`](../interfaces/AudioPlayback.md)

Defined in: [src/asset/assets/audio-asset.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L118)

#### Parameters

##### options?

[`AudioPlayOptions`](../interfaces/AudioPlayOptions.md) = `{}`

#### Returns

[`AudioPlayback`](../interfaces/AudioPlayback.md)

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`play`](../interfaces/AudioAsset.md#play)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/asset/assets/audio-asset.ts:168](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L168)

音频是 CPU/媒体资源，设备丢失无需重建。

#### Returns

`void`

***

### release()

> **release**(): `void`

Defined in: [src/asset/assets/abstract-value-asset.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/abstract-value-asset.ts#L35)

释放一次引用；计数归零时调用 [AbstractValueAsset.destroy](../../abstract-value-asset/classes/AbstractValueAsset.md#destroy)。

#### Returns

`void`

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`release`](../interfaces/AudioAsset.md#release)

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

#### Implementation of

[`AudioAsset`](../interfaces/AudioAsset.md).[`retain`](../interfaces/AudioAsset.md#retain)

#### Inherited from

[`AbstractValueAsset`](../../abstract-value-asset/classes/AbstractValueAsset.md).[`retain`](../../abstract-value-asset/classes/AbstractValueAsset.md#retain)

***

### fromBuffer()

> `static` **fromBuffer**(`buffer`, `options?`): `AudioAssetImpl`

Defined in: [src/asset/assets/audio-asset.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L80)

#### Parameters

##### buffer

`AudioBuffer`

##### options?

[`AudioAssetInitOptions`](../interfaces/AudioAssetInitOptions.md) = `{}`

#### Returns

`AudioAssetImpl`

***

### fromElement()

> `static` **fromElement**(`element`, `options?`): `AudioAssetImpl`

Defined in: [src/asset/assets/audio-asset.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L87)

#### Parameters

##### element

`HTMLAudioElement`

##### options?

[`AudioAssetInitOptions`](../interfaces/AudioAssetInitOptions.md) = `{}`

#### Returns

`AudioAssetImpl`
