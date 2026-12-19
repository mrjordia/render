[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/video-asset](../README.md) / VideoAsset

# Interface: VideoAsset

Defined in: [src/asset/assets/video-asset.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L10)

视频资产。
使用薄包装拥有 HTMLVideoElement、帧回调与播放状态的生命周期。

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

### autoUpdate

> `readonly` **autoUpdate**: `boolean`

Defined in: [src/asset/assets/video-asset.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L14)

***

### element

> `readonly` **element**: `HTMLVideoElement`

Defined in: [src/asset/assets/video-asset.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L11)

***

### playing

> `readonly` **playing**: `boolean`

Defined in: [src/asset/assets/video-asset.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L13)

***

### texture

> `readonly` **texture**: [`VideoTexture`](../../../../texture/video-texture/classes/VideoTexture.md)

Defined in: [src/asset/assets/video-asset.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L12)

## Methods

### pause()

> **pause**(): `void`

Defined in: [src/asset/assets/video-asset.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L16)

#### Returns

`void`

***

### play()

> **play**(): `Promise`\<`void`\>

Defined in: [src/asset/assets/video-asset.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L15)

#### Returns

`Promise`\<`void`\>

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

***

### seek()

> **seek**(`time`): `void`

Defined in: [src/asset/assets/video-asset.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L17)

#### Parameters

##### time

`number`

#### Returns

`void`

***

### setLoop()

> **setLoop**(`loop`): `void`

Defined in: [src/asset/assets/video-asset.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L18)

#### Parameters

##### loop

`boolean`

#### Returns

`void`

***

### setMuted()

> **setMuted**(`muted`): `void`

Defined in: [src/asset/assets/video-asset.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/video-asset.ts#L19)

#### Parameters

##### muted

`boolean`

#### Returns

`void`
