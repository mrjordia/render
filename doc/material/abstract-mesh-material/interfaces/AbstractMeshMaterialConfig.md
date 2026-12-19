[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/abstract-mesh-material](../README.md) / AbstractMeshMaterialConfig

# Interface: AbstractMeshMaterialConfig

Defined in: [src/material/abstract-mesh-material.ts:69](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L69)

网格材质基础配置（面朝向、顶点 / 实例色、裁剪平面等）。

## Extends

- [`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md)

## Extended by

- [`MeshBasicMaterialConfig`](../../mesh-basic-material/interfaces/MeshBasicMaterialConfig.md)
- [`MeshLambertMaterialConfig`](../../mesh-lambert-material/interfaces/MeshLambertMaterialConfig.md)
- [`MeshStandardMaterialConfig`](../../mesh-standard-material/interfaces/MeshStandardMaterialConfig.md)
- [`ShaderMaterialConfig`](../../shader-material/interfaces/ShaderMaterialConfig.md)

## Properties

### albedoColor

> **albedoColor**: [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/material/abstract-material.ts:26](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L26)

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`albedoColor`](../../abstract-material/interfaces/AbstractMaterialConfig.md#albedocolor)

***

### albedoColorSpace?

> `optional` **albedoColorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/abstract-material.ts:28](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L28)

albedoColor 的颜色空间；默认 SRGB（glTF baseColorFactor 请显式传 LINEAR_SRGB）。

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`albedoColorSpace`](../../abstract-material/interfaces/AbstractMaterialConfig.md#albedocolorspace)

***

### blendMode?

> `optional` **blendMode?**: [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/material/abstract-material.ts:34](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L34)

混合模式（默认 ALPHA），仅在 transparent = true 时生效

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`blendMode`](../../abstract-material/interfaces/AbstractMaterialConfig.md#blendmode)

***

### clipEpsilon?

> `optional` **clipEpsilon?**: `number`

Defined in: [src/material/abstract-mesh-material.ts:94](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L94)

裁剪边缘 epsilon（默认 0）

***

### clipIntersection?

> `optional` **clipIntersection?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:92](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L92)

多平面组合语义：false=并集（默认），true=交集

***

### clipPlanes?

> `optional` **clipPlanes?**: readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:85](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L85)

世界空间裁剪平面（`dot(n, p) + d >= 0` 保留）。
平面数量决定是否产生 `USE_CLIP_PLANES_WORLD` 着色器变体；
**平面数值/数量变化不会重建管线**（由 uniform 中的数量驱动循环）。

***

### colorWrite?

> `optional` **colorWrite?**: `boolean`

Defined in: [src/material/abstract-material.ts:36](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L36)

是否写入颜色（默认 true）；false 用于模板遮罩/封口 mask 趟

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`colorWrite`](../../abstract-material/interfaces/AbstractMaterialConfig.md#colorwrite)

***

### depthCompare?

> `optional` **depthCompare?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-material.ts:38](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L38)

深度比较覆盖；null/省略表示沿用视口配置

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`depthCompare`](../../abstract-material/interfaces/AbstractMaterialConfig.md#depthcompare)

***

### depthWriteEnabled?

> `optional` **depthWriteEnabled?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-material.ts:32](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L32)

深度写覆盖；null/省略表示沿用视口配置

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`depthWriteEnabled`](../../abstract-material/interfaces/AbstractMaterialConfig.md#depthwriteenabled)

***

### instanceColorAlpha?

> `optional` **instanceColorAlpha?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:72](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L72)

是否把每实例颜色 alpha 乘进最终 alpha（默认 false，需配合 USE_INSTANCE_COLOR_ALPHA）

***

### localClipPlanes?

> `optional` **localClipPlanes?**: readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:90](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L90)

对象本地空间裁剪平面（普通网格=模型空间、蒙皮=骨架空间、实例批=批内本地空间）。
是否非空决定 `USE_CLIP_PLANES_LOCAL` 变体（会额外输出 `positionObject` varying）。

***

### name

> **name**: `string`

Defined in: [src/material/abstract-material.ts:25](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L25)

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`name`](../../abstract-material/interfaces/AbstractMaterialConfig.md#name)

***

### opacity

> **opacity**: `number`

Defined in: [src/material/abstract-material.ts:29](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L29)

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`opacity`](../../abstract-material/interfaces/AbstractMaterialConfig.md#opacity)

***

### side

> **side**: [`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

Defined in: [src/material/abstract-mesh-material.ts:70](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L70)

***

### stencilMode?

> `optional` **stencilMode?**: [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-material.ts:40](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L40)

语义化模板模式（默认 NONE）

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`stencilMode`](../../abstract-material/interfaces/AbstractMaterialConfig.md#stencilmode)

***

### stencilReference?

> `optional` **stencilReference?**: `number`

Defined in: [src/material/abstract-material.ts:42](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L42)

动态模板参考值（0-255，默认 1），不改变管线

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`stencilReference`](../../abstract-material/interfaces/AbstractMaterialConfig.md#stencilreference)

***

### transparent

> **transparent**: `boolean`

Defined in: [src/material/abstract-material.ts:30](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L30)

#### Inherited from

[`AbstractMaterialConfig`](../../abstract-material/interfaces/AbstractMaterialConfig.md).[`transparent`](../../abstract-material/interfaces/AbstractMaterialConfig.md#transparent)

***

### vertexColorAlpha?

> `optional` **vertexColorAlpha?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:79](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L79)

是否把顶点色 alpha 乘进最终 alpha（默认 false，需配合 USE_VERTEX_COLOR_ALPHA）

***

### vertexColors?

> `optional` **vertexColors?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:77](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L77)

是否启用几何体自带的每顶点颜色（默认 true）。
仅在 `geometry.hasVertexColors` 成立时生效；关闭后可忽略导入资产里的 COLOR_0。
