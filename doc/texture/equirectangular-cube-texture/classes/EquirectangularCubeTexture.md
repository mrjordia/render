[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/equirectangular-cube-texture](../README.md) / EquirectangularCubeTexture

# Class: EquirectangularCubeTexture

Defined in: [src/texture/equirectangular-cube-texture.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/equirectangular-cube-texture.ts#L21)

把等距柱状（equirectangular）HDR 图像转换为立方体贴图。

## Remarks

常用于生成环境 cube（IBL）与天空盒，或作为 PMREM 预过滤的源。

## Extends

- [`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md)\<[`EquirectangularCubeTextureOptions`](../interfaces/EquirectangularCubeTextureOptions.md)\>

## Constructors

### Constructor

> **new EquirectangularCubeTexture**(`name`, `url`, `opt`): `EquirectangularCubeTexture`

Defined in: [src/texture/equirectangular-cube-texture.ts:23](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/equirectangular-cube-texture.ts#L23)

#### Parameters

##### name

`string`

##### url

`string`

##### opt

[`EquirectangularCubeTextureOptions`](../interfaces/EquirectangularCubeTextureOptions.md)

#### Returns

`EquirectangularCubeTexture`

#### Overrides

`AbstractCubeTexture<EquirectangularCubeTextureOptions>.constructor`

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/abstract-resource.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L16)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`destroyed`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#destroyed)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`id`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/texture/abstract-texture.ts:17](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L17)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`name`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#name)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`revision`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#revision)

***

### sourcePath

> `readonly` **sourcePath**: `string`

Defined in: [src/texture/abstract-texture.ts:18](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L18)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`sourcePath`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#sourcepath)

***

### type

> `readonly` **type**: [`TEXTURE`](../../../constant/enumerations/RESOURCE_TYPE.md#texture) = `RESOURCE_TYPE.TEXTURE`

Defined in: [src/texture/abstract-texture.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L16)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`type`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#type)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:19](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L19)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`uvOffset`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#uvoffset)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/abstract-texture.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L21)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`uvRotation`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#uvrotation)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:20](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L20)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`uvScale`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#uvscale)

## Accessors

### colorSpace

#### Get Signature

> **get** **colorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/abstract-texture.ts:66](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L66)

纹理颜色空间；省略时按线性处理。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`colorSpace`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#colorspace)

***

### format

#### Get Signature

> **get** **format**(): `GPUTextureFormat`

Defined in: [src/texture/abstract-texture.ts:61](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L61)

##### Returns

`GPUTextureFormat`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`format`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#format)

***

### isDestroyed

#### Get Signature

> **get** **isDestroyed**(): `boolean`

Defined in: [src/texture/abstract-texture.ts:72](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L72)

##### Returns

`boolean`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`isDestroyed`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#isdestroyed)

***

### mipLevelCount

#### Get Signature

> **get** **mipLevelCount**(): `number`

Defined in: [src/texture/abstract-texture.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L42)

##### Returns

`number`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`mipLevelCount`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#miplevelcount)

***

### textureResource

#### Get Signature

> **get** **textureResource**(): [`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/texture/abstract-texture.ts:56](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L56)

##### Returns

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`textureResource`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#textureresource)

## Methods

### ~~decRef()~~

> **decRef**(): `void`

Defined in: [src/texture/abstract-texture.ts:100](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L100)

#### Returns

`void`

#### Deprecated

使用 release()

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`decRef`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#decref)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/texture/equirectangular-cube-texture.ts:142](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/equirectangular-cube-texture.ts#L142)

#### Returns

`void`

#### Overrides

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`destroy`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#destroy)

***

### generateMipmap()

> **generateMipmap**(): `void`

Defined in: [src/texture/abstract-cube-texture.ts:95](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-cube-texture.ts#L95)

#### Returns

`void`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`generateMipmap`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#generatemipmap)

***

### generateTextureResource()

> **generateTextureResource**(`options`): [`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/texture/equirectangular-cube-texture.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/equirectangular-cube-texture.ts#L27)

#### Parameters

##### options

[`EquirectangularCubeTextureOptions`](../interfaces/EquirectangularCubeTextureOptions.md)

#### Returns

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

#### Overrides

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`generateTextureResource`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#generatetextureresource)

***

### getSize()

> **getSize**(): \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:108](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L108)

#### Returns

\[`number`, `number`\]

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`getSize`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#getsize)

***

### getView()

> **getView**(`descriptor?`): `GPUTextureView`

Defined in: [src/texture/abstract-cube-texture.ts:80](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-cube-texture.ts#L80)

#### Parameters

##### descriptor?

`GPUTextureViewDescriptor`

#### Returns

`GPUTextureView`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`getView`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#getview)

***

### ~~incRef()~~

> **incRef**(): `void`

Defined in: [src/texture/abstract-texture.ts:95](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L95)

#### Returns

`void`

#### Deprecated

使用 retain()

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`incRef`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#incref)

***

### recreate()

> **recreate**(): `Promise`\<`void`\>

Defined in: [src/texture/equirectangular-cube-texture.ts:122](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/equirectangular-cube-texture.ts#L122)

设备丢失/尺寸/来源变化后重建 GPU 资源。

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`recreate`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#recreate)

***

### release()

> **release**(): `void`

Defined in: [src/texture/abstract-texture.ts:84](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L84)

释放引用；归零时销毁。

#### Returns

`void`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`release`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#release)

***

### resize()

> **resize**(`_width`, `_height`): `void`

Defined in: [src/texture/abstract-cube-texture.ts:89](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-cube-texture.ts#L89)

#### Parameters

##### \_width

`number`

##### \_height

`number`

#### Returns

`void`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`resize`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#resize)

***

### retain()

> **retain**(): `this`

Defined in: [src/texture/abstract-texture.ts:77](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L77)

增加引用；AssetScope / AssetStore 使用。

#### Returns

`this`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`retain`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#retain)

***

### uploadMipData()

> **uploadMipData**(`data`, `layout`, `extent`, `mipLevel?`): `void`

Defined in: [src/texture/abstract-texture.ts:113](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L113)

#### Parameters

##### data

`GPUAllowSharedBufferSource`

##### layout

`GPUTexelCopyBufferLayout`

##### extent

`GPUExtent3DStrict`

##### mipLevel?

`number` = `0`

#### Returns

`void`

#### Inherited from

[`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md).[`uploadMipData`](../../abstract-cube-texture/classes/AbstractCubeTexture.md#uploadmipdata)

***

### load()

> `static` **load**(`name`, `url`, `partialOpt?`): `Promise`\<`EquirectangularCubeTexture`\>

Defined in: [src/texture/equirectangular-cube-texture.ts:83](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/equirectangular-cube-texture.ts#L83)

#### Parameters

##### name

`string`

##### url

`string`

##### partialOpt?

`Partial`\<[`EquirectangularCubeTextureOptions`](../interfaces/EquirectangularCubeTextureOptions.md)\>

#### Returns

`Promise`\<`EquirectangularCubeTexture`\>
