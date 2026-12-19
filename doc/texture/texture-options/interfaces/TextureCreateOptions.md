[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [texture/texture-options](../README.md) / TextureCreateOptions

# Interface: TextureCreateOptions

Defined in: [src/texture/texture-options.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L8)

纹理创建选项；从 TextureManager 拆出，避免 asset 契约层间接依赖 Engine。

## Extended by

- [`AbstractCubeTextureOptions`](../../abstract-cube-texture/interfaces/AbstractCubeTextureOptions.md)
- [`BaseTextureOptions`](../../base-texture/interfaces/BaseTextureOptions.md)
- [`CanvasTextureOptions`](../../canvas-texture/interfaces/CanvasTextureOptions.md)
- [`HdrTextureOptions`](../../hdr-texture/interfaces/HdrTextureOptions.md)
- [`ImageTextureOptions`](../../image-texture/interfaces/ImageTextureOptions.md)
- [`SolidTextureOptions`](../../solid-texture/interfaces/SolidTextureOptions.md)
- [`VideoTextureOptions`](../../video-texture/interfaces/VideoTextureOptions.md)

## Properties

### anisotropy

> **anisotropy**: `number`

Defined in: [src/texture/texture-options.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L20)

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/texture-options.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L13)

颜色空间；颜色贴图 sRGB，数据贴图 linear；省略按 linear 处理。

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/texture/texture-options.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L11)

***

### generateMipmap

> **generateMipmap**: `boolean`

Defined in: [src/texture/texture-options.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L19)

***

### height

> **height**: `number`

Defined in: [src/texture/texture-options.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L10)

***

### magFilter

> **magFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L15)

***

### minFilter

> **minFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L14)

***

### mipFilter

> **mipFilter**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L16)

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/texture/texture-options.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L21)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L22)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/texture-options.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L24)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L23)

***

### width

> **width**: `number`

Defined in: [src/texture/texture-options.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L9)

***

### wrapU

> **wrapU**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L17)

***

### wrapV

> **wrapV**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/texture/texture-options.ts#L18)
