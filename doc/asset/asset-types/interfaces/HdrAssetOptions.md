[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-types](../README.md) / HdrAssetOptions

# Interface: HdrAssetOptions

Defined in: [src/asset/asset-types.ts:99](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-types.ts#L99)

HDR 环境贴图资产选项。

`.hdr`(RGBE) 解码为线性 float，默认上传为 `rgba16float`；
需要更高保真（例如 HDR 天光数值范围极大）时可选 `rgba32float`。

## Extends

- `Partial`\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>

## Properties

### anisotropy?

> `optional` **anisotropy?**: `number`

Defined in: [src/texture/texture-options.ts:20](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L20)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`anisotropy`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#anisotropy)

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/texture-options.ts:13](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L13)

颜色空间；颜色贴图 sRGB，数据贴图 linear；省略按 linear 处理。

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`colorSpace`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#colorspace)

***

### flipY?

> `optional` **flipY?**: `boolean`

Defined in: [src/asset/asset-types.ts:101](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-types.ts#L101)

解码后是否上下翻转；默认 false（与 ImageTexture 的行序一致）

***

### format?

> `optional` **format?**: `GPUTextureFormat`

Defined in: [src/texture/texture-options.ts:11](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L11)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`format`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#format)

***

### generateMipmap?

> `optional` **generateMipmap?**: `boolean`

Defined in: [src/texture/texture-options.ts:19](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L19)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`generateMipmap`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#generatemipmap)

***

### height?

> `optional` **height?**: `number`

Defined in: [src/texture/texture-options.ts:10](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L10)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`height`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#height)

***

### keepSource?

> `optional` **keepSource?**: `boolean`

Defined in: [src/asset/asset-types.ts:103](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-types.ts#L103)

是否保留 CPU 侧 float 数据（设备恢复免下载）；默认 true

***

### magFilter?

> `optional` **magFilter?**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:15](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L15)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`magFilter`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#magfilter)

***

### minFilter?

> `optional` **minFilter?**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:14](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L14)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`minFilter`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#minfilter)

***

### mipFilter?

> `optional` **mipFilter?**: [`TEXTURE_FILTER_MODE`](../../../constant/enumerations/TEXTURE_FILTER_MODE.md)

Defined in: [src/texture/texture-options.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L16)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`mipFilter`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#mipfilter)

***

### sampleCount?

> `optional` **sampleCount?**: `number`

Defined in: [src/texture/texture-options.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L21)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`sampleCount`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#samplecount)

***

### uvOffset?

> `optional` **uvOffset?**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:22](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L22)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`uvOffset`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#uvoffset)

***

### uvRotation?

> `optional` **uvRotation?**: `number`

Defined in: [src/texture/texture-options.ts:24](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L24)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`uvRotation`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#uvrotation)

***

### uvScale?

> `optional` **uvScale?**: \[`number`, `number`\]

Defined in: [src/texture/texture-options.ts:23](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L23)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`uvScale`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#uvscale)

***

### width?

> `optional` **width?**: `number`

Defined in: [src/texture/texture-options.ts:9](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L9)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`width`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#width)

***

### wrapU?

> `optional` **wrapU?**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:17](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L17)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`wrapU`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#wrapu)

***

### wrapV?

> `optional` **wrapV?**: [`TEXTURE_WRAP_MODE`](../../../constant/enumerations/TEXTURE_WRAP_MODE.md)

Defined in: [src/texture/texture-options.ts:18](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/texture-options.ts#L18)

#### Inherited from

[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md).[`wrapV`](../../../texture/texture-options/interfaces/TextureCreateOptions.md#wrapv)
