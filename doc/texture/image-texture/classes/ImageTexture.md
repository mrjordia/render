[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/image-texture](../README.md) / ImageTexture

# Class: ImageTexture

Defined in: [src/texture/image-texture.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L26)

图片纹理（以 `HTMLImageElement` / `ImageBitmap` 为源，实现 [Asset](../../../asset/asset-types/interfaces/Asset.md) 以接入资产引用计数）。

## Extends

- [`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md)\<[`ImageTextureOptions`](../interfaces/ImageTextureOptions.md)\>

## Implements

- [`Asset`](../../../asset/asset-types/interfaces/Asset.md)

## Constructors

### Constructor

> **new ImageTexture**(`name`, `url`, `bitmap`, `opt`, `source?`): `ImageTexture`

Defined in: [src/texture/image-texture.ts:31](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L31)

#### Parameters

##### name

`string`

##### url

`string`

##### bitmap

`ImageBitmap`

##### opt

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)

##### source?

[`ImageTextureSource`](../../image-source/type-aliases/ImageTextureSource.md) \| `null` = `null`

#### Returns

`ImageTexture`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`constructor`](../../abstract-texture/classes/AbstractTexture.md#constructor)

## Properties

### assetKey

> **assetKey**: `string` = `''`

Defined in: [src/texture/image-texture.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L27)

#### Implementation of

[`Asset`](../../../asset/asset-types/interfaces/Asset.md).[`assetKey`](../../../asset/asset-types/interfaces/Asset.md#assetkey)

***

### assetType

> `readonly` **assetType**: [`IMAGE`](../../../asset/asset-types/enumerations/ASSET_TYPE.md#image) = `ASSET_TYPE.IMAGE`

Defined in: [src/texture/image-texture.ts:28](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L28)

#### Implementation of

[`Asset`](../../../asset/asset-types/interfaces/Asset.md).[`assetType`](../../../asset/asset-types/interfaces/Asset.md#assettype)

***

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/abstract-resource.ts:16](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/resource/abstract-resource.ts#L16)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`destroyed`](../../abstract-texture/classes/AbstractTexture.md#destroyed)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`id`](../../abstract-texture/classes/AbstractTexture.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/texture/abstract-texture.ts:17](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L17)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`name`](../../abstract-texture/classes/AbstractTexture.md#name)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`revision`](../../abstract-texture/classes/AbstractTexture.md#revision)

***

### sourcePath

> `readonly` **sourcePath**: `string`

Defined in: [src/texture/abstract-texture.ts:18](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L18)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`sourcePath`](../../abstract-texture/classes/AbstractTexture.md#sourcepath)

***

### type

> `readonly` **type**: [`TEXTURE`](../../../constant/enumerations/RESOURCE_TYPE.md#texture) = `RESOURCE_TYPE.TEXTURE`

Defined in: [src/texture/abstract-texture.ts:16](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L16)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`type`](../../abstract-texture/classes/AbstractTexture.md#type)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:19](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L19)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvOffset`](../../abstract-texture/classes/AbstractTexture.md#uvoffset)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/abstract-texture.ts:21](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L21)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvRotation`](../../abstract-texture/classes/AbstractTexture.md#uvrotation)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:20](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L20)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvScale`](../../abstract-texture/classes/AbstractTexture.md#uvscale)

## Accessors

### colorSpace

#### Get Signature

> **get** **colorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/abstract-texture.ts:66](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L66)

纹理颜色空间；省略时按线性处理。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`colorSpace`](../../abstract-texture/classes/AbstractTexture.md#colorspace)

***

### format

#### Get Signature

> **get** **format**(): `GPUTextureFormat`

Defined in: [src/texture/abstract-texture.ts:61](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L61)

##### Returns

`GPUTextureFormat`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`format`](../../abstract-texture/classes/AbstractTexture.md#format)

***

### isDestroyed

#### Get Signature

> **get** **isDestroyed**(): `boolean`

Defined in: [src/texture/abstract-texture.ts:72](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L72)

##### Returns

`boolean`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`isDestroyed`](../../abstract-texture/classes/AbstractTexture.md#isdestroyed)

***

### mipLevelCount

#### Get Signature

> **get** **mipLevelCount**(): `number`

Defined in: [src/texture/abstract-texture.ts:42](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L42)

##### Returns

`number`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`mipLevelCount`](../../abstract-texture/classes/AbstractTexture.md#miplevelcount)

***

### source

#### Get Signature

> **get** **source**(): [`ImageTextureSource`](../../image-source/type-aliases/ImageTextureSource.md) \| `null`

Defined in: [src/texture/image-texture.ts:43](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L43)

##### Returns

[`ImageTextureSource`](../../image-source/type-aliases/ImageTextureSource.md) \| `null`

***

### textureResource

#### Get Signature

> **get** **textureResource**(): [`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/texture/abstract-texture.ts:56](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L56)

##### Returns

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`textureResource`](../../abstract-texture/classes/AbstractTexture.md#textureresource)

## Methods

### ~~decRef()~~

> **decRef**(): `void`

Defined in: [src/texture/abstract-texture.ts:100](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L100)

#### Returns

`void`

#### Deprecated

使用 release()

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`decRef`](../../abstract-texture/classes/AbstractTexture.md#decref)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/texture/image-texture.ts:159](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L159)

#### Returns

`void`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`destroy`](../../abstract-texture/classes/AbstractTexture.md#destroy)

***

### generateMipmap()

> **generateMipmap**(): `void`

Defined in: [src/texture/abstract-texture.ts:123](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L123)

#### Returns

`void`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`generateMipmap`](../../abstract-texture/classes/AbstractTexture.md#generatemipmap)

***

### getSize()

> **getSize**(): \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:108](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L108)

#### Returns

\[`number`, `number`\]

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`getSize`](../../abstract-texture/classes/AbstractTexture.md#getsize)

***

### getView()

> **getView**(`desc?`): `GPUTextureView`

Defined in: [src/texture/abstract-texture.ts:104](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L104)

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

Defined in: [src/texture/abstract-texture.ts:95](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L95)

#### Returns

`void`

#### Deprecated

使用 retain()

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`incRef`](../../abstract-texture/classes/AbstractTexture.md#incref)

***

### recreate()

> **recreate**(): `Promise`\<`void`\>

Defined in: [src/texture/image-texture.ts:143](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L143)

设备丢失/来源变更后重新解码并上传；尺寸需与原图一致。

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`recreate`](../../abstract-texture/classes/AbstractTexture.md#recreate)

***

### release()

> **release**(): `void`

Defined in: [src/texture/abstract-texture.ts:84](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L84)

释放引用；归零时销毁。

#### Returns

`void`

#### Implementation of

[`Asset`](../../../asset/asset-types/interfaces/Asset.md).[`release`](../../../asset/asset-types/interfaces/Asset.md#release)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`release`](../../abstract-texture/classes/AbstractTexture.md#release)

***

### resize()

> **resize**(`width`, `height`): `void`

Defined in: [src/texture/image-texture.ts:79](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L79)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`resize`](../../abstract-texture/classes/AbstractTexture.md#resize)

***

### retain()

> **retain**(): `this`

Defined in: [src/texture/abstract-texture.ts:77](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L77)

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

Defined in: [src/texture/abstract-texture.ts:113](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-texture.ts#L113)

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

***

### createFromBitmap()

> `static` **createFromBitmap**(`name`, `sourcePath`, `bitmap`, `partialOpt?`, `source?`): `ImageTexture`

Defined in: [src/texture/image-texture.ts:109](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L109)

从已解码的 ImageBitmap 创建纹理。
供 GLB bufferView / data URI 内嵌图片复用。

#### Parameters

##### name

`string`

##### sourcePath

`string`

##### bitmap

`ImageBitmap`

##### partialOpt?

`Partial`\<[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)\>

##### source?

[`ImageTextureSource`](../../image-source/type-aliases/ImageTextureSource.md) \| `null` = `null`

#### Returns

`ImageTexture`

***

### ~~load()~~

> `static` **load**(`name`, `url`, `partialOpt?`): `Promise`\<`ImageTexture`\>

Defined in: [src/texture/image-texture.ts:124](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-texture.ts#L124)

#### Parameters

##### name

`string`

##### url

`string`

##### partialOpt?

`Partial`\<[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)\>

#### Returns

`Promise`\<`ImageTexture`\>

#### Deprecated

使用 ImageLoader.instance.load()
