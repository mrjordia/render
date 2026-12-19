[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-types](../README.md) / ImageAssetOptions

# Interface: ImageAssetOptions

Defined in: [src/asset/asset-types.ts:86](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-types.ts#L86)

图片资产选项；与 ImageTexture 实现对齐。

## Extends

- `Partial`\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>

## Properties

### anisotropy?

> `optional` **anisotropy?**: `number`

Defined in: [src/texture/texture-options.ts:20](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L20)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`anisotropy`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#anisotropy)

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/texture-options.ts:13](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L13)

颜色空间；颜色贴图 sRGB，数据贴图 linear；省略按 linear 处理。

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`colorSpace`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#colorspace)

***

### fallback?

> `optional` **fallback?**: `"magenta"` \| `"reject"`

Defined in: [src/asset/asset-types.ts:88](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-types.ts#L88)

加载失败策略，默认 'magenta'

***

### format?

> `optional` **format?**: `GPUTextureFormat`

Defined in: [src/texture/texture-options.ts:11](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L11)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`format`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#format)

***

### generateMipmap?

> `optional` **generateMipmap?**: `boolean`

Defined in: [src/texture/texture-options.ts:19](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L19)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`generateMipmap`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#generatemipmap)

***

### height?

> `optional` **height?**: `number`

Defined in: [src/texture/texture-options.ts:10](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L10)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`height`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#height)

***

### magFilter?

> `optional` **magFilter?**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:15](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L15)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`magFilter`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#magfilter)

***

### minFilter?

> `optional` **minFilter?**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:14](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L14)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`minFilter`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#minfilter)

***

### mipFilter?

> `optional` **mipFilter?**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:16](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L16)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`mipFilter`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#mipfilter)

***

### recreateSource?

> `optional` **recreateSource?**: `"none"` \| `"refetch"` \| `"keep-data"`

Defined in: [src/asset/asset-types.ts:90](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/asset-types.ts#L90)

设备丢失后重新获取来源的策略，默认 'refetch'

***

### sampleCount?

> `optional` **sampleCount?**: `number`

Defined in: [src/texture/texture-options.ts:21](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L21)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`sampleCount`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#samplecount)

***

### uvOffset?

> `optional` **uvOffset?**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:22](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L22)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`uvOffset`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#uvoffset)

***

### uvRotation?

> `optional` **uvRotation?**: `number`

Defined in: [src/texture/texture-options.ts:24](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L24)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`uvRotation`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#uvrotation)

***

### uvScale?

> `optional` **uvScale?**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:23](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L23)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`uvScale`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#uvscale)

***

### width?

> `optional` **width?**: `number`

Defined in: [src/texture/texture-options.ts:9](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L9)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`width`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#width)

***

### wrapU?

> `optional` **wrapU?**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:17](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L17)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`wrapU`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#wrapu)

***

### wrapV?

> `optional` **wrapV?**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:18](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/texture-options.ts#L18)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`wrapV`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#wrapv)
