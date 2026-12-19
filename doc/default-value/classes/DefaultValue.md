[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [default-value](../README.md) / DefaultValue

# Class: DefaultValue

Defined in: [src/default-value.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/default-value.ts#L18)

全局默认资源提供者（静态单例）。

## Remarks

提供渲染所需的安全兜底资源：默认采样器、空 Uniform 缓冲、白色纹理、空 cube 纹理。
当材质/几何缺少某张贴图或某个绑定时，引擎回退到这里的占位对象，避免空绑定导致管线校验失败。
资源惰性创建并复用；[DefaultValue.destroy](#destroy) 会释放内部持有的 GPU 资源。

## Accessors

### emptyCubeTexture

#### Get Signature

> **get** `static` **emptyCubeTexture**(): [`SolidCubeTexture`](../../texture/solid-cube-texture/classes/SolidCubeTexture.md)

Defined in: [src/default-value.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/default-value.ts#L57)

纯色（空）cube 纹理，用于缺省环境 cube 绑定。

##### Returns

[`SolidCubeTexture`](../../texture/solid-cube-texture/classes/SolidCubeTexture.md)

***

### emptyTexture

#### Get Signature

> **get** `static` **emptyTexture**(): [`AbstractTexture`](../../texture/abstract-texture/classes/AbstractTexture.md)

Defined in: [src/default-value.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/default-value.ts#L52)

白色 1×1 纹理，用于缺省颜色/反照率贴图绑定。

##### Returns

[`AbstractTexture`](../../texture/abstract-texture/classes/AbstractTexture.md)

***

### emptyUniformBuffer

#### Get Signature

> **get** `static` **emptyUniformBuffer**(): `GPUBuffer`

Defined in: [src/default-value.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/default-value.ts#L39)

默认尺寸（[UNIFORM\_BUFFER\_SIZE](../../constant/variables/UNIFORM_BUFFER_SIZE.md)）的全零 Uniform 缓冲，用于缺省 UBO 绑定。

##### Returns

`GPUBuffer`

***

### sampler

#### Get Signature

> **get** `static` **sampler**(): `GPUSampler`

Defined in: [src/default-value.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/default-value.ts#L26)

默认线性采样器（LINEAR + CLAMP_TO_EDGE），用于缺省纹理绑定。

##### Returns

`GPUSampler`

## Methods

### destroy()

> `static` **destroy**(): `void`

Defined in: [src/default-value.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/default-value.ts#L62)

释放内部持有的默认资源；通常在引擎销毁或 GPU 设备丢失时调用。

#### Returns

`void`
