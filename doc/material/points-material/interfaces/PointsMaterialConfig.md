[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/points-material](../README.md) / PointsMaterialConfig

# Interface: PointsMaterialConfig

Defined in: [src/material/points-material.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/points-material.ts#L17)

点精灵材质配置。

## Extends

- [`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md)

## Extended by

- [`ParticleMaterialConfig`](../../../particle/particle-material/interfaces/ParticleMaterialConfig.md)

## Properties

### albedoColor

> **albedoColor**: [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/material/abstract-material.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L26)

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`albedoColor`](../../abstract-material/interfaces/AbstractMaterialConfig.md#albedocolor)

***

### albedoColorSpace?

> `optional` **albedoColorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/abstract-material.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L28)

albedoColor 的颜色空间；默认 SRGB（glTF baseColorFactor 请显式传 LINEAR_SRGB）。

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`albedoColorSpace`](../../abstract-material/interfaces/AbstractMaterialConfig.md#albedocolorspace)

***

### albedoTexture

> **albedoTexture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/points-material.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/points-material.ts#L20)

***

### blendMode?

> `optional` **blendMode?**: [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/material/abstract-material.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L34)

混合模式（默认 ALPHA），仅在 transparent = true 时生效

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`blendMode`](../../abstract-material/interfaces/AbstractMaterialConfig.md#blendmode)

***

### colorWrite?

> `optional` **colorWrite?**: `boolean`

Defined in: [src/material/abstract-material.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L36)

是否写入颜色（默认 true）；false 用于模板遮罩/封口 mask 趟

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`colorWrite`](../../abstract-material/interfaces/AbstractMaterialConfig.md#colorwrite)

***

### depthCompare?

> `optional` **depthCompare?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-material.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L38)

深度比较覆盖；null/省略表示沿用视口配置

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`depthCompare`](../../abstract-material/interfaces/AbstractMaterialConfig.md#depthcompare)

***

### depthWriteEnabled?

> `optional` **depthWriteEnabled?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-material.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L32)

深度写覆盖；null/省略表示沿用视口配置

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`depthWriteEnabled`](../../abstract-material/interfaces/AbstractMaterialConfig.md#depthwriteenabled)

***

### name

> **name**: `string`

Defined in: [src/material/abstract-material.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L25)

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`name`](../../abstract-material/interfaces/AbstractMaterialConfig.md#name)

***

### opacity

> **opacity**: `number`

Defined in: [src/material/abstract-material.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L29)

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`opacity`](../../abstract-material/interfaces/AbstractMaterialConfig.md#opacity)

***

### pointSize

> **pointSize**: `number`

Defined in: [src/material/points-material.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/points-material.ts#L18)

***

### sizeMode

> **sizeMode**: [`POINT_SIZE_MODE`](../../../constant/enumerations/POINT_SIZE_MODE.md)

Defined in: [src/material/points-material.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/points-material.ts#L19)

***

### stencilMode?

> `optional` **stencilMode?**: [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-material.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L40)

语义化模板模式（默认 NONE）

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`stencilMode`](../../abstract-material/interfaces/AbstractMaterialConfig.md#stencilmode)

***

### stencilReference?

> `optional` **stencilReference?**: `number`

Defined in: [src/material/abstract-material.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L42)

动态模板参考值（0-255，默认 1），不改变管线

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`stencilReference`](../../abstract-material/interfaces/AbstractMaterialConfig.md#stencilreference)

***

### transparent

> **transparent**: `boolean`

Defined in: [src/material/abstract-material.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L30)

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`transparent`](../../abstract-material/interfaces/AbstractMaterialConfig.md#transparent)
