[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/shader-material](../README.md) / ShaderMaterialConfig

# Interface: ShaderMaterialConfig

Defined in: [src/material/shader-material.ts:122](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L122)

`ShaderMaterial` 配置。

## Remarks

继承自 `AbstractMeshMaterialConfig` 的渲染状态（`side`、`opacity`、`transparent`、
`depthWriteEnabled`、`blendMode`、`colorWrite`、`depthCompare`、`stencilMode`、`stencilReference`、
`albedoColor`、`clipPlanes`、`localClipPlanes` 等）全部沿用既有配置字段。
`uniforms` / `textures` schema 在构造后不可变；运行期只更新 uniform / 贴图值。

## Extends

- [`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md)

## Properties

### albedoColor

> **albedoColor**: [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/material/abstract-material.ts:26](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L26)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`albedoColor`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#albedocolor)

***

### albedoColorSpace?

> `optional` **albedoColorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/abstract-material.ts:28](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L28)

albedoColor 的颜色空间；默认 SRGB（glTF baseColorFactor 请显式传 LINEAR_SRGB）。

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`albedoColorSpace`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#albedocolorspace)

***

### blendMode?

> `optional` **blendMode?**: [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/material/abstract-material.ts:34](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L34)

混合模式（默认 ALPHA），仅在 transparent = true 时生效

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`blendMode`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#blendmode)

***

### clipEpsilon?

> `optional` **clipEpsilon?**: `number`

Defined in: [src/material/abstract-mesh-material.ts:94](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L94)

裁剪边缘 epsilon（默认 0）

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`clipEpsilon`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#clipepsilon)

***

### clipIntersection?

> `optional` **clipIntersection?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:92](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L92)

多平面组合语义：false=并集（默认），true=交集

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`clipIntersection`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#clipintersection)

***

### clipPlanes?

> `optional` **clipPlanes?**: readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:85](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L85)

世界空间裁剪平面（`dot(n, p) + d >= 0` 保留）。
平面数量决定是否产生 `USE_CLIP_PLANES_WORLD` 着色器变体；
**平面数值/数量变化不会重建管线**（由 uniform 中的数量驱动循环）。

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`clipPlanes`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#clipplanes)

***

### colorWrite?

> `optional` **colorWrite?**: `boolean`

Defined in: [src/material/abstract-material.ts:36](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L36)

是否写入颜色（默认 true）；false 用于模板遮罩/封口 mask 趟

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`colorWrite`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#colorwrite)

***

### defines?

> `optional` **defines?**: readonly `string`[]

Defined in: [src/material/shader-material.ts:128](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L128)

额外 shader define（存在性开关，仅支持 `#ifdef` 集合语义）

***

### depthCompare?

> `optional` **depthCompare?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-material.ts:38](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L38)

深度比较覆盖；null/省略表示沿用视口配置

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`depthCompare`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#depthcompare)

***

### depthWriteEnabled?

> `optional` **depthWriteEnabled?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-material.ts:32](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L32)

深度写覆盖；null/省略表示沿用视口配置

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`depthWriteEnabled`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#depthwriteenabled)

***

### features?

> `optional` **features?**: [`ShaderMaterialFeatures`](ShaderMaterialFeatures.md)

Defined in: [src/material/shader-material.ts:134](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L134)

引擎特性声明（默认全部关闭；`fragment.colorOutput` 默认 `'engine'`）

***

### fragmentShader

> **fragmentShader**: `string`

Defined in: [src/material/shader-material.ts:126](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L126)

片元 WGSL 源码（使用引擎预处理器子集；必须包含 `@fragment fn fragmentMain`）

***

### instanceColorAlpha?

> `optional` **instanceColorAlpha?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:72](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L72)

是否把每实例颜色 alpha 乘进最终 alpha（默认 false，需配合 USE_INSTANCE_COLOR_ALPHA）

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`instanceColorAlpha`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#instancecoloralpha)

***

### localClipPlanes?

> `optional` **localClipPlanes?**: readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:90](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L90)

对象本地空间裁剪平面（普通网格=模型空间、蒙皮=骨架空间、实例批=批内本地空间）。
是否非空决定 `USE_CLIP_PLANES_LOCAL` 变体（会额外输出 `positionObject` varying）。

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`localClipPlanes`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#localclipplanes)

***

### name

> **name**: `string`

Defined in: [src/material/abstract-material.ts:25](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L25)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`name`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#name)

***

### opacity

> **opacity**: `number`

Defined in: [src/material/abstract-material.ts:29](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L29)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`opacity`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#opacity)

***

### shadow?

> `optional` **shadow?**: [`ShaderMaterialShadowConfig`](../../material-shadow/interfaces/ShaderMaterialShadowConfig.md)

Defined in: [src/material/shader-material.ts:139](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L139)

可选：自定义阴影投射着色器（让顶点位移 / alpha discard 与阴影匹配）。
省略时阴影使用引擎标准几何阴影管线（不匹配自定义位移 / discard）。

***

### side

> **side**: [`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

Defined in: [src/material/abstract-mesh-material.ts:70](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L70)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`side`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#side)

***

### stencilMode?

> `optional` **stencilMode?**: [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-material.ts:40](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L40)

语义化模板模式（默认 NONE）

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`stencilMode`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#stencilmode)

***

### stencilReference?

> `optional` **stencilReference?**: `number`

Defined in: [src/material/abstract-material.ts:42](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L42)

动态模板参考值（0-255，默认 1），不改变管线

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`stencilReference`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#stencilreference)

***

### textures?

> `optional` **textures?**: `Readonly`\<`Record`\<`string`, [`MaterialTextureDecl`](../../material-schema/interfaces/MaterialTextureDecl.md)\>\>

Defined in: [src/material/shader-material.ts:132](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L132)

自定义贴图 schema（最多 4 个，binding 9..12；自定义采样器 binding 13..16）

***

### transparent

> **transparent**: `boolean`

Defined in: [src/material/abstract-material.ts:30](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L30)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`transparent`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#transparent)

***

### uniforms?

> `optional` **uniforms?**: `Readonly`\<`Record`\<`string`, [`MaterialUniformFieldDecl`](../../material-schema/interfaces/MaterialUniformFieldDecl.md)\>\>

Defined in: [src/material/shader-material.ts:130](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L130)

自定义 uniform schema（写入 group 3 binding 8 的独立参数 UBO）

***

### vertexColorAlpha?

> `optional` **vertexColorAlpha?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:79](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L79)

是否把顶点色 alpha 乘进最终 alpha（默认 false，需配合 USE_VERTEX_COLOR_ALPHA）

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`vertexColorAlpha`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#vertexcoloralpha)

***

### vertexColors?

> `optional` **vertexColors?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:77](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L77)

是否启用几何体自带的每顶点颜色（默认 true）。
仅在 `geometry.hasVertexColors` 成立时生效；关闭后可忽略导入资产里的 COLOR_0。

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`vertexColors`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#vertexcolors)

***

### vertexShader

> **vertexShader**: `string`

Defined in: [src/material/shader-material.ts:124](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L124)

顶点 WGSL 源码（使用引擎预处理器子集；必须包含 `@vertex fn vertexMain`）
