[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/audio-asset](../README.md) / AudioPlayback

# Interface: AudioPlayback

Defined in: [src/asset/assets/audio-asset.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L21)

音频播放句柄（用于暂停 / 停止 / 调节音量等）。

## Properties

### ended

> `readonly` **ended**: `Promise`\<`void`\>

Defined in: [src/asset/assets/audio-asset.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L23)

播放自然结束或 stop() 后 resolve

## Methods

### pause()?

> `optional` **pause**(): `void`

Defined in: [src/asset/assets/audio-asset.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L27)

仅流式模式支持

#### Returns

`void`

***

### seek()?

> `optional` **seek**(`time`): `void`

Defined in: [src/asset/assets/audio-asset.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L29)

仅流式模式支持

#### Parameters

##### time

`number`

#### Returns

`void`

***

### setVolume()

> **setVolume**(`volume`, `fade?`): `void`

Defined in: [src/asset/assets/audio-asset.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L24)

#### Parameters

##### volume

`number`

##### fade?

`number`

#### Returns

`void`

***

### stop()

> **stop**(`fadeOut?`): `void`

Defined in: [src/asset/assets/audio-asset.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/audio-asset.ts#L25)

#### Parameters

##### fadeOut?

`number`

#### Returns

`void`
