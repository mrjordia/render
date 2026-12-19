[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/equirectangular-cube-texture](../README.md) / EquirectangularCubeTextureOptions

# Interface: EquirectangularCubeTextureOptions

Defined in: [src/texture/equirectangular-cube-texture.ts:10](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/equirectangular-cube-texture.ts#L10)

等距柱状（equirectangular）转立方体贴图选项。

## Extends

- [`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md)

## Properties

### anisotropy

> **anisotropy**: `number`

Defined in: [src/texture/texture-options.ts:20](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L20)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`anisotropy`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#anisotropy)

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/texture-options.ts:13](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L13)

颜色空间；颜色贴图 sRGB，数据贴图 linear；省略按 linear 处理。

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`colorSpace`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#colorspace)

***

### faceSize

> **faceSize**: `number`

Defined in: [src/texture/abstract-cube-texture.ts:13](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/abstract-cube-texture.ts#L13)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`faceSize`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#facesize)

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/texture/texture-options.ts:11](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L11)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`format`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#format)

***

### generateMipmap

> **generateMipmap**: `boolean`

Defined in: [src/texture/texture-options.ts:19](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L19)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`generateMipmap`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#generatemipmap)

***

### height

> **height**: `number`

Defined in: [src/texture/texture-options.ts:10](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L10)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`height`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#height)

***

### magFilter

> **magFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:15](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L15)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`magFilter`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#magfilter)

***

### minFilter

> **minFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:14](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L14)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`minFilter`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#minfilter)

***

### mipFilter

> **mipFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:16](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L16)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`mipFilter`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#mipfilter)

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/texture/texture-options.ts:21](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L21)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`sampleCount`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#samplecount)

***

### source

> **source**: `ImageBitmap` \| `HTMLImageElement`

Defined in: [src/texture/equirectangular-cube-texture.ts:11](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/equirectangular-cube-texture.ts#L11)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:22](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L22)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`uvOffset`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#uvoffset)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/texture-options.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L24)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`uvRotation`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#uvrotation)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L23)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`uvScale`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#uvscale)

***

### width

> **width**: `number`

Defined in: [src/texture/texture-options.ts:9](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L9)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`width`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#width)

***

### wrapU

> **wrapU**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:17](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L17)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`wrapU`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#wrapu)

***

### wrapV

> **wrapV**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:18](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/texture-options.ts#L18)

#### Inherited from

[`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md).[`wrapV`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md#wrapv)
