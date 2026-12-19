[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/gpu-texture-pool](../README.md) / GPUTexturePool

# Class: GPUTexturePool

Defined in: [src/core/render/gpu-texture-pool.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/gpu-texture-pool.ts#L8)

GPU 纹理池：按描述符（尺寸/格式/采样数/usage）复用并回收 GPUTexture，降低频繁创建 / 销毁开销。

## Constructors

### Constructor

> **new GPUTexturePool**(): `GPUTexturePool`

#### Returns

`GPUTexturePool`

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `GPUTexturePool`

Defined in: [src/core/render/gpu-texture-pool.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/gpu-texture-pool.ts#L22)

##### Returns

`GPUTexturePool`

## Methods

### clearAll()

> **clearAll**(): `void`

Defined in: [src/core/render/gpu-texture-pool.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/gpu-texture-pool.ts#L78)

#### Returns

`void`

***

### flush()

> **flush**(): `void`

Defined in: [src/core/render/gpu-texture-pool.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/gpu-texture-pool.ts#L69)

#### Returns

`void`

***

### get()

> **get**(`desc`): [`GPUTextureResource`](../../../resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/core/render/gpu-texture-pool.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/gpu-texture-pool.ts#L33)

#### Parameters

##### desc

`GPUTextureDescriptor`

#### Returns

[`GPUTextureResource`](../../../resource/gpu-texture-resource/classes/GPUTextureResource.md)

***

### initialize()

> **initialize**(`sizeInMB?`): `void`

Defined in: [src/core/render/gpu-texture-pool.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/gpu-texture-pool.ts#L27)

#### Parameters

##### sizeInMB?

`number`

#### Returns

`void`

***

### release()

> **release**(`tex`): `void`

Defined in: [src/core/render/gpu-texture-pool.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/gpu-texture-pool.ts#L48)

#### Parameters

##### tex

[`GPUTextureResource`](../../../resource/gpu-texture-resource/classes/GPUTextureResource.md)

#### Returns

`void`
