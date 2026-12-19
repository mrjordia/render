[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/video-texture](../README.md) / VideoTextureOptions

# Interface: VideoTextureOptions

Defined in: [src/texture/video-texture.ts:13](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/video-texture.ts#L13)

视频纹理选项。

## Extends

- [`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)

## Properties

### anisotropy

> **anisotropy**: `number`

Defined in: [src/texture/texture-options.ts:20](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L20)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`anisotropy`](../../texture-options/interfaces/TextureCreateOptions.md#anisotropy)

***

### autoUpdate?

> `optional` **autoUpdate?**: `boolean`

Defined in: [src/texture/video-texture.ts:15](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/video-texture.ts#L15)

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/texture-options.ts:13](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L13)

颜色空间；颜色贴图 sRGB，数据贴图 linear；省略按 linear 处理。

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`colorSpace`](../../texture-options/interfaces/TextureCreateOptions.md#colorspace)

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/texture/texture-options.ts:11](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L11)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`format`](../../texture-options/interfaces/TextureCreateOptions.md#format)

***

### generateMipmap

> **generateMipmap**: `boolean`

Defined in: [src/texture/texture-options.ts:19](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L19)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`generateMipmap`](../../texture-options/interfaces/TextureCreateOptions.md#generatemipmap)

***

### height

> **height**: `number`

Defined in: [src/texture/texture-options.ts:10](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L10)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`height`](../../texture-options/interfaces/TextureCreateOptions.md#height)

***

### magFilter

> **magFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:15](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L15)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`magFilter`](../../texture-options/interfaces/TextureCreateOptions.md#magfilter)

***

### minFilter

> **minFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:14](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L14)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`minFilter`](../../texture-options/interfaces/TextureCreateOptions.md#minfilter)

***

### mipFilter

> **mipFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:16](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L16)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`mipFilter`](../../texture-options/interfaces/TextureCreateOptions.md#mipfilter)

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/texture/texture-options.ts:21](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L21)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`sampleCount`](../../texture-options/interfaces/TextureCreateOptions.md#samplecount)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:22](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L22)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`uvOffset`](../../texture-options/interfaces/TextureCreateOptions.md#uvoffset)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/texture-options.ts:24](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L24)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`uvRotation`](../../texture-options/interfaces/TextureCreateOptions.md#uvrotation)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:23](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L23)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`uvScale`](../../texture-options/interfaces/TextureCreateOptions.md#uvscale)

***

### video

> **video**: `HTMLVideoElement`

Defined in: [src/texture/video-texture.ts:14](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/video-texture.ts#L14)

***

### width

> **width**: `number`

Defined in: [src/texture/texture-options.ts:9](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L9)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`width`](../../texture-options/interfaces/TextureCreateOptions.md#width)

***

### wrapU

> **wrapU**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:17](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L17)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`wrapU`](../../texture-options/interfaces/TextureCreateOptions.md#wrapu)

***

### wrapV

> **wrapV**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:18](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L18)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`wrapV`](../../texture-options/interfaces/TextureCreateOptions.md#wrapv)
