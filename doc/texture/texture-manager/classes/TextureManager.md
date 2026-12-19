[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/texture-manager](../README.md) / TextureManager

# Class: TextureManager

Defined in: [src/texture/texture-manager.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L21)

**`Internal`**

纹理创建工具与默认纹理缓存。
用户入口为 AssetSystem / ImageLoader / VideoLoader；本类不再从根入口导出。

## Properties

### mipBindGroupLayout

> **mipBindGroupLayout**: `GPUBindGroupLayout` \| `null` = `null`

Defined in: [src/texture/texture-manager.ts:29](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L29)

mip 降采样 BindGroup 布局（线性）。

***

### mipBindGroupLayoutSrgb

> **mipBindGroupLayoutSrgb**: `GPUBindGroupLayout` \| `null` = `null`

Defined in: [src/texture/texture-manager.ts:33](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L33)

mip 降采样 BindGroup 布局（sRGB 感知）。

***

### mipComputePipeline

> **mipComputePipeline**: `GPUComputePipeline` \| `null` = `null`

Defined in: [src/texture/texture-manager.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L27)

mip 降采样计算管线（线性）。

***

### mipComputePipelineSrgb

> **mipComputePipelineSrgb**: `GPUComputePipeline` \| `null` = `null`

Defined in: [src/texture/texture-manager.ts:31](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L31)

mip 降采样计算管线（sRGB 感知）。

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `TextureManager`

Defined in: [src/texture/texture-manager.ts:81](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L81)

单例（懒创建）。

##### Returns

`TextureManager`

## Methods

### createBaseTexture()

> **createBaseTexture**(`name`, `opt`): [`BaseTexture`](../../base-texture/classes/BaseTexture.md)

Defined in: [src/texture/texture-manager.ts:257](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L257)

创建基础（可写 / 渲染附件）纹理并登记管理。

#### Parameters

##### name

`string`

名称

##### opt

`Partial`\<[`BaseTextureOptions`](../../base-texture/interfaces/BaseTextureOptions.md)\>

纹理选项

#### Returns

[`BaseTexture`](../../base-texture/classes/BaseTexture.md)

基础纹理

***

### createCanvasTexture()

> **createCanvasTexture**(`name`, `canvas`, `opt?`): [`CanvasTexture`](../../canvas-texture/classes/CanvasTexture.md)

Defined in: [src/texture/texture-manager.ts:270](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L270)

创建画布纹理并登记管理。

#### Parameters

##### name

`string`

名称

##### canvas

`HTMLCanvasElement` \| `OffscreenCanvas`

画布源

##### opt?

`Partial`\<[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)\>

纹理选项

#### Returns

[`CanvasTexture`](../../canvas-texture/classes/CanvasTexture.md)

画布纹理

***

### destroy()

> **destroy**(): `void`

Defined in: [src/texture/texture-manager.ts:290](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L290)

销毁并清空全部缓存纹理与 mip 管线。

#### Returns

`void`

***

### getDefaultNormalTexture()

> **getDefaultNormalTexture**(): [`SolidTexture`](../../solid-texture/classes/SolidTexture.md)

Defined in: [src/texture/texture-manager.ts:154](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L154)

获取缓存的默认法线纹理（0.5,0.5,1）。

#### Returns

[`SolidTexture`](../../solid-texture/classes/SolidTexture.md)

***

### getEmptyCubeTexture()

> **getEmptyCubeTexture**(): [`SolidCubeTexture`](../../solid-cube-texture/classes/SolidCubeTexture.md)

Defined in: [src/texture/texture-manager.ts:164](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L164)

获取黑色纯色 cube 纹理（环境兜底）。

#### Returns

[`SolidCubeTexture`](../../solid-cube-texture/classes/SolidCubeTexture.md)

***

### getMagentaTexture()

> **getMagentaTexture**(): [`SolidTexture`](../../solid-texture/classes/SolidTexture.md)

Defined in: [src/texture/texture-manager.ts:145](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L145)

获取缓存的品红 1×1 纹理（错误/缺失贴图兜底）。

#### Returns

[`SolidTexture`](../../solid-texture/classes/SolidTexture.md)

***

### getWhiteTexture()

> **getWhiteTexture**(): [`SolidTexture`](../../solid-texture/classes/SolidTexture.md)

Defined in: [src/texture/texture-manager.ts:136](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L136)

获取缓存的白色 1×1 纹理（缺省贴图兜底）。

#### Returns

[`SolidTexture`](../../solid-texture/classes/SolidTexture.md)

***

### initMipComputePipeline()

> **initMipComputePipeline**(): `void`

Defined in: [src/texture/texture-manager.ts:91](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L91)

初始化（惰性创建）mip 降采样计算管线与布局（线性 + sRGB 两套）。

#### Returns

`void`

***

### ~~loadImageTexture()~~

> **loadImageTexture**(`name`, `url`, `opt?`, `cacheKey?`): `Promise`\<[`ImageTexture`](../../image-texture/classes/ImageTexture.md)\>

Defined in: [src/texture/texture-manager.ts:171](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L171)

#### Parameters

##### name

`string`

##### url

`string`

##### opt?

`Partial`\<[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)\>

##### cacheKey?

`string` = `...`

#### Returns

`Promise`\<[`ImageTexture`](../../image-texture/classes/ImageTexture.md)\>

#### Deprecated

使用 ImageLoader.instance.load()，并交由 AssetStore 管理缓存

***

### ~~loadImageTextureFromData()~~

> **loadImageTextureFromData**(`name`, `data`, `mimeType`, `opt?`, `cacheKey?`): `Promise`\<[`ImageTexture`](../../image-texture/classes/ImageTexture.md)\>

Defined in: [src/texture/texture-manager.ts:194](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L194)

从内嵌字节（GLB bufferView / data URI）加载图片纹理。
cacheKey 用于区分同一图片在不同 sampler 下的纹理实例。

#### Parameters

##### name

`string`

##### data

`Uint8Array`

##### mimeType

`string` \| `null`

##### opt?

`Partial`\<[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)\>

##### cacheKey?

`string` = `...`

#### Returns

`Promise`\<[`ImageTexture`](../../image-texture/classes/ImageTexture.md)\>

#### Deprecated

使用 ImageLoader.instance.load() 的 data 源

***

### ~~loadVideoTexture()~~

> **loadVideoTexture**(`name`, `videoUrl`, `partialOpt?`): `Promise`\<[`VideoTexture`](../../video-texture/classes/VideoTexture.md)\>

Defined in: [src/texture/texture-manager.ts:228](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L228)

#### Parameters

##### name

`string`

##### videoUrl

`string`

##### partialOpt?

`Partial`\<[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md) & `object`\>

#### Returns

`Promise`\<[`VideoTexture`](../../video-texture/classes/VideoTexture.md)\>

#### Deprecated

使用 VideoLoader.instance.load()，它会管理媒体元素与帧回调

***

### onDeviceLost()

> **onDeviceLost**(): `void`

Defined in: [src/texture/texture-manager.ts:277](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L277)

设备丢失：仅重置与新设备相关的计算管线，不销毁缓存中的纹理对象。

#### Returns

`void`

***

### release()

> **release**(): `void`

Defined in: [src/texture/texture-manager.ts:285](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-manager.ts#L285)

释放与新设备相关的计算管线（等价于 `onDeviceLost`）。

#### Returns

`void`
