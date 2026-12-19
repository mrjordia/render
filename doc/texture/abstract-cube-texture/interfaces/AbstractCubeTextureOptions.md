[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [texture/abstract-cube-texture](../README.md) / AbstractCubeTextureOptions

# Interface: AbstractCubeTextureOptions

Defined in: [src/texture/abstract-cube-texture.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/abstract-cube-texture.ts#L12)

立方体贴图选项基类（6 面）。

## Extends

- [`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)

## Extended by

- [`EquirectangularCubeTextureOptions`](../../equirectangular-cube-texture/interfaces/EquirectangularCubeTextureOptions.md)
- [`HdrCubeTextureOptions`](../../hdr-cube-texture/interfaces/HdrCubeTextureOptions.md)
- [`SolidCubeTextureOptions`](../../solid-cube-texture/interfaces/SolidCubeTextureOptions.md)

## Properties

### anisotropy

> **anisotropy**: `number`

Defined in: [src/texture/texture-options.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L20)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`anisotropy`](../../texture-options/interfaces/TextureCreateOptions.md#anisotropy)

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/texture-options.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L13)

颜色空间；颜色贴图 sRGB，数据贴图 linear；省略按 linear 处理。

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`colorSpace`](../../texture-options/interfaces/TextureCreateOptions.md#colorspace)

***

### faceSize

> **faceSize**: `number`

Defined in: [src/texture/abstract-cube-texture.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/abstract-cube-texture.ts#L13)

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/texture/texture-options.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L11)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`format`](../../texture-options/interfaces/TextureCreateOptions.md#format)

***

### generateMipmap

> **generateMipmap**: `boolean`

Defined in: [src/texture/texture-options.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L19)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`generateMipmap`](../../texture-options/interfaces/TextureCreateOptions.md#generatemipmap)

***

### height

> **height**: `number`

Defined in: [src/texture/texture-options.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L10)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`height`](../../texture-options/interfaces/TextureCreateOptions.md#height)

***

### magFilter

> **magFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L15)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`magFilter`](../../texture-options/interfaces/TextureCreateOptions.md#magfilter)

***

### minFilter

> **minFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L14)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`minFilter`](../../texture-options/interfaces/TextureCreateOptions.md#minfilter)

***

### mipFilter

> **mipFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L16)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`mipFilter`](../../texture-options/interfaces/TextureCreateOptions.md#mipfilter)

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/texture/texture-options.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L21)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`sampleCount`](../../texture-options/interfaces/TextureCreateOptions.md#samplecount)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L22)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`uvOffset`](../../texture-options/interfaces/TextureCreateOptions.md#uvoffset)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/texture-options.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L24)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`uvRotation`](../../texture-options/interfaces/TextureCreateOptions.md#uvrotation)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L23)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`uvScale`](../../texture-options/interfaces/TextureCreateOptions.md#uvscale)

***

### width

> **width**: `number`

Defined in: [src/texture/texture-options.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L9)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`width`](../../texture-options/interfaces/TextureCreateOptions.md#width)

***

### wrapU

> **wrapU**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L17)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`wrapU`](../../texture-options/interfaces/TextureCreateOptions.md#wrapu)

***

### wrapV

> **wrapV**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L18)

#### Inherited from

[`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md).[`wrapV`](../../texture-options/interfaces/TextureCreateOptions.md#wrapv)
