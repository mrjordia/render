[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [audio/audio-system](../README.md) / AudioSystem

# Class: AudioSystem

Defined in: [src/audio/audio-system.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L16)

音频系统单例。
负责 AudioContext 生命周期、主音量、unlock/resume/suspend 与音频解码。

## Constructors

### Constructor

> **new AudioSystem**(`config?`): `AudioSystem`

Defined in: [src/audio/audio-system.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L31)

#### Parameters

##### config?

[`AudioSystemConfig`](../interfaces/AudioSystemConfig.md) = `{}`

#### Returns

`AudioSystem`

## Accessors

### context

#### Get Signature

> **get** **context**(): `AudioContext`

Defined in: [src/audio/audio-system.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L40)

##### Returns

`AudioContext`

***

### destination

#### Get Signature

> **get** **destination**(): `AudioNode`

Defined in: [src/audio/audio-system.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L47)

##### Returns

`AudioNode`

***

### hasContext

#### Get Signature

> **get** **hasContext**(): `boolean`

Defined in: [src/audio/audio-system.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L36)

##### Returns

`boolean`

***

### masterVolume

#### Get Signature

> **get** **masterVolume**(): `number`

Defined in: [src/audio/audio-system.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L58)

##### Returns

`number`

#### Set Signature

> **set** **masterVolume**(`value`): `void`

Defined in: [src/audio/audio-system.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L62)

##### Parameters

###### value

`number`

##### Returns

`void`

***

### state

#### Get Signature

> **get** **state**(): `AudioContextState`

Defined in: [src/audio/audio-system.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L54)

##### Returns

`AudioContextState`

***

### instance

#### Get Signature

> **get** `static` **instance**(): `AudioSystem`

Defined in: [src/audio/audio-system.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L19)

##### Returns

`AudioSystem`

## Methods

### createBuffer()

> **createBuffer**(`channels`, `length`, `sampleRate`): `AudioBuffer`

Defined in: [src/audio/audio-system.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L98)

#### Parameters

##### channels

`number`

##### length

`number`

##### sampleRate

`number`

#### Returns

`AudioBuffer`

***

### decode()

> **decode**(`data`): `Promise`\<`AudioBuffer`\>

Defined in: [src/audio/audio-system.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L91)

#### Parameters

##### data

`ArrayBuffer`

#### Returns

`Promise`\<`AudioBuffer`\>

***

### destroy()

> **destroy**(): `void`

Defined in: [src/audio/audio-system.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L102)

#### Returns

`void`

***

### resume()

> **resume**(): `Promise`\<`void`\>

Defined in: [src/audio/audio-system.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L81)

#### Returns

`Promise`\<`void`\>

***

### setMasterVolume()

> **setMasterVolume**(`value`): `void`

Defined in: [src/audio/audio-system.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L69)

#### Parameters

##### value

`number`

#### Returns

`void`

***

### suspend()

> **suspend**(): `Promise`\<`void`\>

Defined in: [src/audio/audio-system.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L85)

#### Returns

`Promise`\<`void`\>

***

### unlock()

> **unlock**(): `Promise`\<`void`\>

Defined in: [src/audio/audio-system.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/audio/audio-system.ts#L74)

必须在用户手势中调用，解除浏览器自动播放限制。

#### Returns

`Promise`\<`void`\>
