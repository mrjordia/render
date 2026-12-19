[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/abstract-texture](../README.md) / AbstractTexture

# Abstract Class: AbstractTexture\<T\>

Defined in: [src/texture/abstract-texture.ts:15](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L15)

纹理抽象基类：管理 `GPUTexture`、纹理视图、采样器与销毁（继承 [AbstractResource](../../../core/resource/abstract-resource/classes/AbstractResource.md)）。

## Extends

- [`AbstractResource`](../../../core/resource/abstract-resource/classes/AbstractResource.md)

## Extended by

- [`AbstractCubeTexture`](../../abstract-cube-texture/classes/AbstractCubeTexture.md)
- [`BaseTexture`](../../base-texture/classes/BaseTexture.md)
- [`CanvasTexture`](../../canvas-texture/classes/CanvasTexture.md)
- [`HdrTexture`](../../hdr-texture/classes/HdrTexture.md)
- [`ImageTexture`](../../image-texture/classes/ImageTexture.md)
- [`SolidTexture`](../../solid-texture/classes/SolidTexture.md)
- [`VideoTexture`](../../video-texture/classes/VideoTexture.md)

## Type Parameters

### T

`T` *extends* [`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md) = [`TextureCreateOptions`](../../texture-options/interfaces/TextureCreateOptions.md)

## Constructors

### Constructor

> **new AbstractTexture**\<`T`\>(`name`, `sourcePath?`, `opt`): `AbstractTexture`\<`T`\>

Defined in: [src/texture/abstract-texture.ts:28](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L28)

#### Parameters

##### name

`string`

##### sourcePath?

`string` = `""`

##### opt

`T`

#### Returns

`AbstractTexture`\<`T`\>

#### Overrides

[`AbstractResource`](../../../core/resource/abstract-resource/classes/AbstractResource.md).[`constructor`](../../../core/resource/abstract-resource/classes/AbstractResource.md#constructor)

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/abstract-resource.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L16)

#### Inherited from

[`AbstractResource`](../../../core/resource/abstract-resource/classes/AbstractResource.md).[`destroyed`](../../../core/resource/abstract-resource/classes/AbstractResource.md#destroyed)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractResource`](../../../core/resource/abstract-resource/classes/AbstractResource.md).[`id`](../../../core/resource/abstract-resource/classes/AbstractResource.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/texture/abstract-texture.ts:17](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L17)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractResource`](../../../core/resource/abstract-resource/classes/AbstractResource.md).[`revision`](../../../core/resource/abstract-resource/classes/AbstractResource.md#revision)

***

### sourcePath

> `readonly` **sourcePath**: `string`

Defined in: [src/texture/abstract-texture.ts:18](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L18)

***

### type

> `readonly` **type**: [`TEXTURE`](../../../constant/enumerations/RESOURCE_TYPE.md#texture) = `RESOURCE_TYPE.TEXTURE`

Defined in: [src/texture/abstract-texture.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L16)

#### Overrides

[`AbstractResource`](../../../core/resource/abstract-resource/classes/AbstractResource.md).[`type`](../../../core/resource/abstract-resource/classes/AbstractResource.md#type)

***

### uvOffset

> **uvOffset**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:19](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L19)

***

### uvRotation

> **uvRotation**: `number`

Defined in: [src/texture/abstract-texture.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L21)

***

### uvScale

> **uvScale**: \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:20](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L20)

## Accessors

### colorSpace

#### Get Signature

> **get** **colorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/texture/abstract-texture.ts:66](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L66)

纹理颜色空间；省略时按线性处理。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

***

### format

#### Get Signature

> **get** **format**(): `GPUTextureFormat`

Defined in: [src/texture/abstract-texture.ts:61](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L61)

##### Returns

`GPUTextureFormat`

***

### isDestroyed

#### Get Signature

> **get** **isDestroyed**(): `boolean`

Defined in: [src/texture/abstract-texture.ts:72](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L72)

##### Returns

`boolean`

***

### mipLevelCount

#### Get Signature

> **get** **mipLevelCount**(): `number`

Defined in: [src/texture/abstract-texture.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L42)

##### Returns

`number`

***

### textureResource

#### Get Signature

> **get** **textureResource**(): [`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

Defined in: [src/texture/abstract-texture.ts:56](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L56)

##### Returns

[`GPUTextureResource`](../../../core/resource/gpu-texture-resource/classes/GPUTextureResource.md)

## Methods

### ~~decRef()~~

> **decRef**(): `void`

Defined in: [src/texture/abstract-texture.ts:100](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L100)

#### Returns

`void`

#### Deprecated

使用 release()

***

### destroy()

> `abstract` **destroy**(): `void`

Defined in: [src/texture/abstract-texture.ts:206](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L206)

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../../core/resource/abstract-resource/classes/AbstractResource.md).[`destroy`](../../../core/resource/abstract-resource/classes/AbstractResource.md#destroy)

***

### generateMipmap()

> **generateMipmap**(): `void`

Defined in: [src/texture/abstract-texture.ts:123](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L123)

#### Returns

`void`

***

### getSize()

> **getSize**(): \[`number`, `number`\]

Defined in: [src/texture/abstract-texture.ts:108](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L108)

#### Returns

\[`number`, `number`\]

***

### getView()

> **getView**(`desc?`): `GPUTextureView`

Defined in: [src/texture/abstract-texture.ts:104](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L104)

#### Parameters

##### desc?

`GPUTextureViewDescriptor`

#### Returns

`GPUTextureView`

***

### ~~incRef()~~

> **incRef**(): `void`

Defined in: [src/texture/abstract-texture.ts:95](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L95)

#### Returns

`void`

#### Deprecated

使用 retain()

***

### recreate()

> `abstract` **recreate**(): `void` \| `Promise`\<`void`\>

Defined in: [src/texture/abstract-texture.ts:209](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L209)

设备丢失/尺寸/来源变化后重建 GPU 资源。

#### Returns

`void` \| `Promise`\<`void`\>

#### Overrides

[`AbstractResource`](../../../core/resource/abstract-resource/classes/AbstractResource.md).[`recreate`](../../../core/resource/abstract-resource/classes/AbstractResource.md#recreate)

***

### release()

> **release**(): `void`

Defined in: [src/texture/abstract-texture.ts:84](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L84)

释放引用；归零时销毁。

#### Returns

`void`

***

### resize()

> **resize**(`width`, `height`): `void`

Defined in: [src/texture/abstract-texture.ts:48](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L48)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### retain()

> **retain**(): `this`

Defined in: [src/texture/abstract-texture.ts:77](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/texture/abstract-texture.ts#L77)

增加引用；AssetScope / AssetStore 使用。

#### Returns

`this`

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
