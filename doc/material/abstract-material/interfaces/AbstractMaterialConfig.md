[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/abstract-material](../README.md) / AbstractMaterialConfig

# Interface: AbstractMaterialConfig

Defined in: [src/material/abstract-material.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L24)

材质基础配置（颜色 / 不透明度 / 混合 / 深度 / 模板等公共项）。

## Extended by

- [`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md)
- [`BaseLineMaterialConfig`](../../base-line-material/interfaces/BaseLineMaterialConfig.md)
- [`BasePointsMaterialConfig`](../../base-points-material/interfaces/BasePointsMaterialConfig.md)
- [`PointsMaterialConfig`](../../points-material/interfaces/PointsMaterialConfig.md)

## Properties

### albedoColor

> **albedoColor**: [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/material/abstract-material.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L26)

***

### albedoColorSpace?

> `optional` **albedoColorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/abstract-material.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L28)

albedoColor 的颜色空间；默认 SRGB（glTF baseColorFactor 请显式传 LINEAR_SRGB）。

***

### blendMode?

> `optional` **blendMode?**: [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/material/abstract-material.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L34)

混合模式（默认 ALPHA），仅在 transparent = true 时生效

***

### colorWrite?

> `optional` **colorWrite?**: `boolean`

Defined in: [src/material/abstract-material.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L36)

是否写入颜色（默认 true）；false 用于模板遮罩/封口 mask 趟

***

### depthCompare?

> `optional` **depthCompare?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-material.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L38)

深度比较覆盖；null/省略表示沿用视口配置

***

### depthWriteEnabled?

> `optional` **depthWriteEnabled?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-material.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L32)

深度写覆盖；null/省略表示沿用视口配置

***

### name

> **name**: `string`

Defined in: [src/material/abstract-material.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L25)

***

### opacity

> **opacity**: `number`

Defined in: [src/material/abstract-material.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L29)

***

### stencilMode?

> `optional` **stencilMode?**: [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-material.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L40)

语义化模板模式（默认 NONE）

***

### stencilReference?

> `optional` **stencilReference?**: `number`

Defined in: [src/material/abstract-material.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L42)

动态模板参考值（0-255，默认 1），不改变管线

***

### transparent

> **transparent**: `boolean`

Defined in: [src/material/abstract-material.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-material.ts#L30)
