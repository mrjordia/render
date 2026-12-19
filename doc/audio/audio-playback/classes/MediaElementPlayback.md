[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [audio/audio-playback](../README.md) / MediaElementPlayback

# Class: MediaElementPlayback

Defined in: [src/audio/audio-playback.ts:144](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L144)

基于 `HTMLAudioElement` 的流式播放句柄。

## Remarks

通过媒体元素播放（适合长音频 / 流式），不支持采样级淡入淡出，音量变更立即生效。

## Implements

- [`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md)

## Constructors

### Constructor

> **new MediaElementPlayback**(`element`, `options`, `onEnded?`): `MediaElementPlayback`

Defined in: [src/audio/audio-playback.ts:160](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L160)

应用选项并开始播放。

#### Parameters

##### element

`HTMLAudioElement`

目标音频元素

##### options

[`AudioPlayOptions`](../../../asset/assets/audio-asset/interfaces/AudioPlayOptions.md)

播放选项（音量 / 循环 / 速率 / 起点）

##### onEnded?

() => `void`

结束回调

#### Returns

`MediaElementPlayback`

## Properties

### ended

> `readonly` **ended**: `Promise`\<`void`\>

Defined in: [src/audio/audio-playback.ts:146](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L146)

播放结束（自然结束或被停止）时 resolve 的 Promise。

#### Implementation of

[`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md).[`ended`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md#ended)

## Methods

### pause()

> **pause**(): `void`

Defined in: [src/audio/audio-playback.ts:214](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L214)

暂停播放（可再次播放）。

#### Returns

`void`

#### Implementation of

[`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md).[`pause`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md#pause)

***

### seek()

> **seek**(`time`): `void`

Defined in: [src/audio/audio-playback.ts:222](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L222)

跳转到指定时间。

#### Parameters

##### time

`number`

目标时间（秒）

#### Returns

`void`

#### Implementation of

[`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md).[`seek`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md#seek)

***

### setVolume()

> **setVolume**(`volume`, `_fade?`): `void`

Defined in: [src/audio/audio-playback.ts:194](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L194)

设置音量（立即生效）。

#### Parameters

##### volume

`number`

目标音量（`[0, 1]`）

##### \_fade?

`number` = `0`

忽略：媒体元素不支持采样级淡变

#### Returns

`void`

#### Implementation of

[`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md).[`setVolume`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md#setvolume)

***

### stop()

> **stop**(`_fadeOut?`): `void`

Defined in: [src/audio/audio-playback.ts:202](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L202)

停止播放并复位到开头。

#### Parameters

##### \_fadeOut?

`number` = `0`

忽略：媒体元素不支持采样级淡出

#### Returns

`void`

#### Implementation of

[`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md).[`stop`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md#stop)
