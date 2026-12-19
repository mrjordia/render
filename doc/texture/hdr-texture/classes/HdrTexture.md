[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/hdr-texture](../README.md) / HdrTexture

# Class: HdrTexture

Defined in: [src/texture/hdr-texture.ts:30](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L30)

与 `ImageTexture` 的区别：数据源是 `Float32Array`（`.hdr` 解码结果），
走 `queue.writeTexture` 而不是 `copyExternalImageToTexture`；
`rgba16float` 需要先把 float32 编码成 half（见 `texture/float16.ts`）。

约定：
- 恒 `LINEAR_SRGB`（`.hdr` 本身是线性数据，不参与 sRGB 解码）；
- 保留 CPU 侧数据（可选），用于设备丢失后免下载重建。

## Extends

- [`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md)\<[`HdrTextureOptions`](../interfaces/HdrTextureOptions.md)\>

## Implements

- [`Asset`](../../../asset/asset-types/interfaces/Asset.md)

## Constructors

### Constructor

> **new HdrTexture**(`name`, `key`, `data`, `width`, `height`, `partial?`): `HdrTexture`

Defined in: [src/texture/hdr-texture.ts:35](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L35)

#### Parameters

##### name

`string`

##### key

`string`

##### data

`Float32Array`

##### width

`number`

##### height

`number`

##### partial?

`Partial`\<[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)\>

#### Returns

`HdrTexture`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`constructor`](../../abstract-texture/classes/AbstractTexture.md#constructor)

## Properties

### assetKey

> **assetKey**: `string` = `''`

Defined in: [src/texture/hdr-texture.ts:31](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L31)

#### Implementation of

[`Asset`](../../../asset/asset-types/interfaces/Asset.md).[`assetKey`](../../../asset/asset-types/interfaces/Asset.md#assetkey)

***

### assetType

> `readonly` **assetType**: [`HDR`](../../../asset/asset-types/enumerations/ASSET_TYPE.md#hdr) = `ASSET_TYPE.HDR`

Defined in: [src/texture/hdr-texture.ts:32](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L32)

#### Implementation of

[`Asset`](../../../asset/asset-types/interfaces/Asset.md).[`assetType`](../../../asset/asset-types/interfaces/Asset.md#assettype)

***

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/abstract-resource.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L16)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`destroyed`](../../abstract-texture/classes/AbstractTexture.md#destroyed)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`id`](../../abstract-texture/classes/AbstractTexture.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/texture/abstract-texture.ts:17](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L17)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`name`](../../abstract-texture/classes/AbstractTexture.md#name)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`revision`](../../abstract-texture/classes/AbstractTexture.md#revision)

***

### sourcePath

> `readonly` **sourcePath**: `string`

Defined in: [src/texture/abstract-texture.ts:18](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L18)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`sourcePath`](../../abstract-texture/classes/AbstractTexture.md#sourcepath)

***

### type

> `readonly` **type**: [`TEXTURE`](../../../constant/enumerations/RESOURCE_TYPE.md#texture) = `RESOURCE_TYPE.TEXTURE`

Defined in: [src/texture/abstract-texture.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L16)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`type`](../../abstract-texture/classes/AbstractTexture.md#type)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:19](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L19)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvOffset`](../../abstract-texture/classes/AbstractTexture.md#uvoffset)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/abstract-texture.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L21)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvRotation`](../../abstract-texture/classes/AbstractTexture.md#uvrotation)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:20](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L20)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvScale`](../../abstract-texture/classes/AbstractTexture.md#uvscale)

## Accessors

### colorSpace

#### Get Signature

> **get** **colorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/abstract-texture.ts:66](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L66)

纹理颜色空间；省略时按线性处理。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`colorSpace`](../../abstract-texture/classes/AbstractTexture.md#colorspace)

***

### format

#### Get Signature

> **get** **format**(): `GPUTextureFormat`

Defined in: [src/texture/abstract-texture.ts:61](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L61)

##### Returns

`GPUTextureFormat`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`format`](../../abstract-texture/classes/AbstractTexture.md#format)

***

### isDestroyed

#### Get Signature

> **get** **isDestroyed**(): `boolean`

Defined in: [src/texture/abstract-texture.ts:72](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L72)

##### Returns

`boolean`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`isDestroyed`](../../abstract-texture/classes/AbstractTexture.md#isdestroyed)

***

### mipLevelCount

#### Get Signature

> **get** **mipLevelCount**(): `number`

Defined in: [src/texture/abstract-texture.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L42)

##### Returns

`number`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`mipLevelCount`](../../abstract-texture/classes/AbstractTexture.md#miplevelcount)

***

### sourceData

#### Get Signature

> **get** **sourceData**(): `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/texture/hdr-texture.ts:67](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L67)

CPU 侧线性数据（设备恢复/PMREM 生成时复用）；`releaseSourceData()` 后可释放。

##### Returns

`Float32Array`\<`ArrayBufferLike`\> \| `null`

***

### textureResource

#### Get Signature

> **get** **textureResource**(): [`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/texture/abstract-texture.ts:56](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L56)

##### Returns

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`textureResource`](../../abstract-texture/classes/AbstractTexture.md#textureresource)

## Methods

### ~~decRef()~~

> **decRef**(): `void`

Defined in: [src/texture/abstract-texture.ts:100](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L100)

#### Returns

`void`

#### Deprecated

使用 release()

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`decRef`](../../abstract-texture/classes/AbstractTexture.md#decref)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/texture/hdr-texture.ts:105](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L105)

#### Returns

`void`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`destroy`](../../abstract-texture/classes/AbstractTexture.md#destroy)

***

### generateMipmap()

> **generateMipmap**(): `void`

Defined in: [src/texture/abstract-texture.ts:123](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L123)

#### Returns

`void`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`generateMipmap`](../../abstract-texture/classes/AbstractTexture.md#generatemipmap)

***

### getSize()

> **getSize**(): \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:108](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L108)

#### Returns

\[`number`, `number`\]

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`getSize`](../../abstract-texture/classes/AbstractTexture.md#getsize)

***

### getView()

> **getView**(`desc?`): `GPUTextureView`

Defined in: [src/texture/abstract-texture.ts:104](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L104)

#### Parameters

##### desc?

`GPUTextureViewDescriptor`

#### Returns

`GPUTextureView`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`getView`](../../abstract-texture/classes/AbstractTexture.md#getview)

***

### ~~incRef()~~

> **incRef**(): `void`

Defined in: [src/texture/abstract-texture.ts:95](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L95)

#### Returns

`void`

#### Deprecated

使用 retain()

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`incRef`](../../abstract-texture/classes/AbstractTexture.md#incref)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/texture/hdr-texture.ts:96](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L96)

设备丢失后重新上传（无需重新下载/解码）。

#### Returns

`void`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`recreate`](../../abstract-texture/classes/AbstractTexture.md#recreate)

***

### release()

> **release**(): `void`

Defined in: [src/texture/abstract-texture.ts:84](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L84)

释放引用；归零时销毁。

#### Returns

`void`

#### Implementation of

[`Asset`](../../../asset/asset-types/interfaces/Asset.md).[`release`](../../../asset/asset-types/interfaces/Asset.md#release)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`release`](../../abstract-texture/classes/AbstractTexture.md#release)

***

### releaseSourceData()

> **releaseSourceData**(): `void`

Defined in: [src/texture/hdr-texture.ts:71](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L71)

#### Returns

`void`

***

### resize()

> **resize**(`_width`, `_height`): `void`

Defined in: [src/texture/hdr-texture.ts:91](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/hdr-texture.ts#L91)

#### Parameters

##### \_width

`number`

##### \_height

`number`

#### Returns

`void`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`resize`](../../abstract-texture/classes/AbstractTexture.md#resize)

***

### retain()

> **retain**(): `this`

Defined in: [src/texture/abstract-texture.ts:77](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L77)

增加引用；AssetScope / AssetStore 使用。

#### Returns

`this`

#### Implementation of

[`Asset`](../../../asset/asset-types/interfaces/Asset.md).[`retain`](../../../asset/asset-types/interfaces/Asset.md#retain)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`retain`](../../abstract-texture/classes/AbstractTexture.md#retain)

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

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uploadMipData`](../../abstract-texture/classes/AbstractTexture.md#uploadmipdata)
