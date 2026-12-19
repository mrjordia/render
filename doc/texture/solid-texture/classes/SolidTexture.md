[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/solid-texture](../README.md) / SolidTexture

# Class: SolidTexture

Defined in: [src/texture/solid-texture.ts:20](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/solid-texture.ts#L20)

纯色纹理（1×1 占位，如白 / 品红 / 默认法线）。

## Extends

- [`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md)\<[`SolidTextureOptions`](../interfaces/SolidTextureOptions.md)\>

## Constructors

### Constructor

> **new SolidTexture**(`type`, `opt`, `pixelData`): `SolidTexture`

Defined in: [src/texture/solid-texture.ts:23](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/solid-texture.ts#L23)

#### Parameters

##### type

[`SOLID_TEXTURE_TYPE`](../../../constant/enumerations/SOLID_TEXTURE_TYPE.md)

##### opt

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)

##### pixelData

`Uint8Array`

#### Returns

`SolidTexture`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`constructor`](../../abstract-texture/classes/AbstractTexture.md#constructor)

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/abstract-resource.ts:16](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/resource/abstract-resource.ts#L16)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`destroyed`](../../abstract-texture/classes/AbstractTexture.md#destroyed)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`id`](../../abstract-texture/classes/AbstractTexture.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/texture/abstract-texture.ts:17](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L17)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`name`](../../abstract-texture/classes/AbstractTexture.md#name)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`revision`](../../abstract-texture/classes/AbstractTexture.md#revision)

***

### solidType

> `readonly` **solidType**: [`SOLID_TEXTURE_TYPE`](../../../constant/enumerations/SOLID_TEXTURE_TYPE.md)

Defined in: [src/texture/solid-texture.ts:21](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/solid-texture.ts#L21)

***

### sourcePath

> `readonly` **sourcePath**: `string`

Defined in: [src/texture/abstract-texture.ts:18](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L18)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`sourcePath`](../../abstract-texture/classes/AbstractTexture.md#sourcepath)

***

### type

> `readonly` **type**: [`TEXTURE`](../../../constant/enumerations/RESOURCE_TYPE.md#texture) = `RESOURCE_TYPE.TEXTURE`

Defined in: [src/texture/abstract-texture.ts:16](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L16)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`type`](../../abstract-texture/classes/AbstractTexture.md#type)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:19](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L19)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvOffset`](../../abstract-texture/classes/AbstractTexture.md#uvoffset)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/abstract-texture.ts:21](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L21)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvRotation`](../../abstract-texture/classes/AbstractTexture.md#uvrotation)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:20](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L20)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`uvScale`](../../abstract-texture/classes/AbstractTexture.md#uvscale)

## Accessors

### colorSpace

#### Get Signature

> **get** **colorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/abstract-texture.ts:66](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L66)

纹理颜色空间；省略时按线性处理。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`colorSpace`](../../abstract-texture/classes/AbstractTexture.md#colorspace)

***

### format

#### Get Signature

> **get** **format**(): `GPUTextureFormat`

Defined in: [src/texture/abstract-texture.ts:61](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L61)

##### Returns

`GPUTextureFormat`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`format`](../../abstract-texture/classes/AbstractTexture.md#format)

***

### isDestroyed

#### Get Signature

> **get** **isDestroyed**(): `boolean`

Defined in: [src/texture/abstract-texture.ts:72](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L72)

##### Returns

`boolean`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`isDestroyed`](../../abstract-texture/classes/AbstractTexture.md#isdestroyed)

***

### mipLevelCount

#### Get Signature

> **get** **mipLevelCount**(): `number`

Defined in: [src/texture/abstract-texture.ts:42](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L42)

##### Returns

`number`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`mipLevelCount`](../../abstract-texture/classes/AbstractTexture.md#miplevelcount)

***

### textureResource

#### Get Signature

> **get** **textureResource**(): [`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/texture/abstract-texture.ts:56](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L56)

##### Returns

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`textureResource`](../../abstract-texture/classes/AbstractTexture.md#textureresource)

## Methods

### ~~decRef()~~

> **decRef**(): `void`

Defined in: [src/texture/abstract-texture.ts:100](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L100)

#### Returns

`void`

#### Deprecated

使用 release()

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`decRef`](../../abstract-texture/classes/AbstractTexture.md#decref)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/texture/solid-texture.ts:94](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/solid-texture.ts#L94)

#### Returns

`void`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`destroy`](../../abstract-texture/classes/AbstractTexture.md#destroy)

***

### generateMipmap()

> **generateMipmap**(): `void`

Defined in: [src/texture/abstract-texture.ts:123](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L123)

#### Returns

`void`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`generateMipmap`](../../abstract-texture/classes/AbstractTexture.md#generatemipmap)

***

### getSize()

> **getSize**(): \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:108](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L108)

#### Returns

\[`number`, `number`\]

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`getSize`](../../abstract-texture/classes/AbstractTexture.md#getsize)

***

### getView()

> **getView**(`desc?`): `GPUTextureView`

Defined in: [src/texture/abstract-texture.ts:104](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L104)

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

Defined in: [src/texture/abstract-texture.ts:95](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L95)

#### Returns

`void`

#### Deprecated

使用 retain()

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`incRef`](../../abstract-texture/classes/AbstractTexture.md#incref)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/texture/solid-texture.ts:87](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/solid-texture.ts#L87)

设备丢失/尺寸/来源变化后重建 GPU 资源。

#### Returns

`void`

#### Overrides

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`recreate`](../../abstract-texture/classes/AbstractTexture.md#recreate)

***

### release()

> **release**(): `void`

Defined in: [src/texture/abstract-texture.ts:84](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L84)

释放引用；归零时销毁。

#### Returns

`void`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`release`](../../abstract-texture/classes/AbstractTexture.md#release)

***

### resize()

> **resize**(`width`, `height`): `void`

Defined in: [src/texture/solid-texture.ts:50](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/solid-texture.ts#L50)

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

Defined in: [src/texture/abstract-texture.ts:77](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L77)

增加引用；AssetScope / AssetStore 使用。

#### Returns

`this`

#### Inherited from

[`AbstractTexture`](../../abstract-texture/classes/AbstractTexture.md).[`retain`](../../abstract-texture/classes/AbstractTexture.md#retain)

***

### uploadMipData()

> **uploadMipData**(`data`, `layout`, `extent`, `mipLevel?`): `void`

Defined in: [src/texture/abstract-texture.ts:113](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/abstract-texture.ts#L113)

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

### create()

> `static` **create**(`type`): `SolidTexture`

Defined in: [src/texture/solid-texture.ts:53](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/solid-texture.ts#L53)

#### Parameters

##### type

[`SOLID_TEXTURE_TYPE`](../../../constant/enumerations/SOLID_TEXTURE_TYPE.md)

#### Returns

`SolidTexture`
