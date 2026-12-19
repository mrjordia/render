[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-texture](../README.md) / GpgpuTexture

# Class: GpgpuTexture

Defined in: [src/gpgpu/gpgpu-texture.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L39)

计算纹理（storage texture）。

适用场景：高度场 / 速度场 / 位移贴图等"计算写出、渲染采样"的数据。

设计要点：
 - **格式前置校验**：构造即校验 storage 格式白名单，避免运行期 WebGPU 延迟报错；
 - **惰性创建**：构造不动 GPU，首次访问 `texture` / `getView()` / `revision` 才创建；
 - **默认视图缓存**：同一 texture 实例复用默认视图；设备恢复（texture 对象变化）后自动刷新；
 - **设备恢复**：底层由 `GPUTextureResource` 托管并注册到 `ResourceManager`，`recreate()` 自动重建。

限制：不支持多采样（storage 纹理必须 sampleCount = 1）；CPU 初始化请通过
`GpgpuTexture` 暴露的资源或自行 `writeTexture`（首期由使用方负责）。

## Constructors

### Constructor

> **new GpgpuTexture**(`config`, `limits?`): `GpgpuTexture`

Defined in: [src/gpgpu/gpgpu-texture.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L57)

#### Parameters

##### config

[`GpgpuTextureConfig`](../interfaces/GpgpuTextureConfig.md)

##### limits?

[`GpgpuLimits`](../../gpgpu-limits/classes/GpgpuLimits.md)

#### Returns

`GpgpuTexture`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/gpgpu/gpgpu-texture.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L40)

***

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-texture.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L41)

## Accessors

### depthOrArrayLayers

#### Get Signature

> **get** **depthOrArrayLayers**(): `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L76)

##### Returns

`number`

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-texture.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L88)

##### Returns

`boolean`

***

### format

#### Get Signature

> **get** **format**(): `GPUTextureFormat`

Defined in: [src/gpgpu/gpgpu-texture.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L80)

##### Returns

`GPUTextureFormat`

***

### height

#### Get Signature

> **get** **height**(): `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L72)

##### Returns

`number`

***

### mipLevelCount

#### Get Signature

> **get** **mipLevelCount**(): `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:84](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L84)

##### Returns

`number`

***

### revision

#### Get Signature

> **get** **revision**(): `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L100)

资源版本号：底层纹理对象变化即自增（设备恢复 / recreate）

##### Returns

`number`

***

### texture

#### Get Signature

> **get** **texture**(): `GPUTexture`

Defined in: [src/gpgpu/gpgpu-texture.ts:93](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L93)

底层纹理（惰性创建）

##### Returns

`GPUTexture`

***

### width

#### Get Signature

> **get** **width**(): `number`

Defined in: [src/gpgpu/gpgpu-texture.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L68)

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-texture.ts:131](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L131)

#### Returns

`void`

***

### getView()

> **getView**(`descriptor?`): `GPUTextureView`

Defined in: [src/gpgpu/gpgpu-texture.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L113)

获取纹理视图。

#### Parameters

##### descriptor?

`GPUTextureViewDescriptor`

传入时创建独立视图（不缓存）；省略时返回缓存的默认视图

#### Returns

`GPUTextureView`

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-texture.ts:125](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-texture.ts#L125)

手动重建（设备丢失恢复由 ResourceManager 统一驱动）

#### Returns

`void`
