[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/audio-asset](../README.md) / AudioAsset

# Interface: AudioAsset

Defined in: [src/asset/assets/audio-asset.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L33)

音频资产；支持解码模式与流式模式。

## Extends

- [`Asset`](../../../asset-types/interfaces/Asset.md)

## Properties

### assetKey

> `readonly` **assetKey**: `string`

Defined in: [src/asset/asset-types.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L79)

#### Inherited from

[`Asset`](../../../asset-types/interfaces/Asset.md).[`assetKey`](../../../asset-types/interfaces/Asset.md#assetkey)

***

### assetType

> `readonly` **assetType**: [`ASSET_TYPE`](../../../asset-types/enumerations/ASSET_TYPE.md)

Defined in: [src/asset/asset-types.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L80)

#### Inherited from

[`Asset`](../../../asset-types/interfaces/Asset.md).[`assetType`](../../../asset-types/interfaces/Asset.md#assettype)

***

### buffer

> `readonly` **buffer**: `AudioBuffer` \| `null`

Defined in: [src/asset/assets/audio-asset.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L38)

解码模式下的 PCM 数据；流式模式为 null

***

### channels

> `readonly` **channels**: `number`

Defined in: [src/asset/assets/audio-asset.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L36)

***

### duration

> `readonly` **duration**: `number`

Defined in: [src/asset/assets/audio-asset.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L34)

***

### element

> `readonly` **element**: `HTMLAudioElement` \| `null`

Defined in: [src/asset/assets/audio-asset.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L40)

流式模式下的媒体元素；解码模式为 null

***

### sampleRate

> `readonly` **sampleRate**: `number`

Defined in: [src/asset/assets/audio-asset.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L35)

## Methods

### play()

> **play**(`options?`): [`AudioPlayback`](AudioPlayback.md)

Defined in: [src/asset/assets/audio-asset.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L41)

#### Parameters

##### options?

[`AudioPlayOptions`](AudioPlayOptions.md)

#### Returns

[`AudioPlayback`](AudioPlayback.md)

***

### release()

> **release**(): `void`

Defined in: [src/asset/asset-types.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L82)

#### Returns

`void`

#### Inherited from

[`Asset`](../../../asset-types/interfaces/Asset.md).[`release`](../../../asset-types/interfaces/Asset.md#release)

***

### retain()

> **retain**(): `this`

Defined in: [src/asset/asset-types.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L81)

#### Returns

`this`

#### Inherited from

[`Asset`](../../../asset-types/interfaces/Asset.md).[`retain`](../../../asset-types/interfaces/Asset.md#retain)
