[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [audio/audio-playback](../README.md) / AudioBufferPlayback

# Class: AudioBufferPlayback

Defined in: [src/audio/audio-playback.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L17)

基于 `AudioBufferSourceNode` 的播放句柄。

## Remarks

支持循环、音量、淡入淡出、播放速率（音调）与自定义 destination。

## Implements

- [`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md)

## Constructors

### Constructor

> **new AudioBufferPlayback**(`context`, `destination`, `buffer`, `options`, `onEnded?`): `AudioBufferPlayback`

Defined in: [src/audio/audio-playback.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L36)

创建并立即开始播放。

#### Parameters

##### context

`AudioContext`

所属 AudioContext

##### destination

`AudioNode`

默认输出目标节点

##### buffer

`AudioBuffer`

待播放的音频缓冲

##### options

[`AudioPlayOptions`](../../../asset/assets/audio-asset/interfaces/AudioPlayOptions.md)

播放选项（音量 / 循环 / 淡入 / 速率 / 起点 / 目标节点）

##### onEnded?

() => `void`

结束回调

#### Returns

`AudioBufferPlayback`

## Properties

### ended

> `readonly` **ended**: `Promise`\<`void`\>

Defined in: [src/audio/audio-playback.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L19)

播放结束（自然结束或被停止）时 resolve 的 Promise。

#### Implementation of

[`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md).[`ended`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md#ended)

## Methods

### setVolume()

> **setVolume**(`volume`, `fade?`): `void`

Defined in: [src/audio/audio-playback.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L79)

设置音量。

#### Parameters

##### volume

`number`

目标音量（`[0, 1]`）

##### fade?

`number` = `0`

淡变时长（秒），0 表示立即

#### Returns

`void`

#### Implementation of

[`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md).[`setVolume`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md#setvolume)

***

### stop()

> **stop**(`fadeOut?`): `void`

Defined in: [src/audio/audio-playback.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-playback.ts#L96)

停止播放。

#### Parameters

##### fadeOut?

`number` = `0`

淡出时长（秒），0 表示立即停止

#### Returns

`void`

#### Implementation of

[`AudioPlayback`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md).[`stop`](../../../asset/assets/audio-asset/interfaces/AudioPlayback.md#stop)
