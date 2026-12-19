[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/mesh-standard-material](../README.md) / MeshStandardMaterialConfig

# Interface: MeshStandardMaterialConfig

Defined in: [src/material/mesh-standard-material.ts:20](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L20)

标准 PBR 材质配置（金属度-粗糙度 + 可选 IBL）。

## Extends

- [`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md)

## Properties

### albedoColor

> **albedoColor**: [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/material/abstract-material.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L26)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`albedoColor`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#albedocolor)

***

### albedoColorSpace?

> `optional` **albedoColorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/abstract-material.ts:28](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L28)

albedoColor 的颜色空间；默认 SRGB（glTF baseColorFactor 请显式传 LINEAR_SRGB）。

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`albedoColorSpace`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#albedocolorspace)

***

### albedoTexture

> **albedoTexture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:21](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L21)

***

### aoTexture

> **aoTexture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L24)

***

### blendMode?

> `optional` **blendMode?**: [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/material/abstract-material.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L34)

混合模式（默认 ALPHA），仅在 transparent = true 时生效

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`blendMode`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#blendmode)

***

### clipEpsilon?

> `optional` **clipEpsilon?**: `number`

Defined in: [src/material/abstract-mesh-material.ts:94](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L94)

裁剪边缘 epsilon（默认 0）

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`clipEpsilon`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#clipepsilon)

***

### clipIntersection?

> `optional` **clipIntersection?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:92](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L92)

多平面组合语义：false=并集（默认），true=交集

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`clipIntersection`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#clipintersection)

***

### clipPlanes?

> `optional` **clipPlanes?**: readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:85](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L85)

世界空间裁剪平面（`dot(n, p) + d >= 0` 保留）。
平面数量决定是否产生 `USE_CLIP_PLANES_WORLD` 着色器变体；
**平面数值/数量变化不会重建管线**（由 uniform 中的数量驱动循环）。

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`clipPlanes`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#clipplanes)

***

### colorWrite?

> `optional` **colorWrite?**: `boolean`

Defined in: [src/material/abstract-material.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L36)

是否写入颜色（默认 true）；false 用于模板遮罩/封口 mask 趟

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`colorWrite`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#colorwrite)

***

### depthCompare?

> `optional` **depthCompare?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-material.ts:38](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L38)

深度比较覆盖；null/省略表示沿用视口配置

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`depthCompare`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#depthcompare)

***

### depthWriteEnabled?

> `optional` **depthWriteEnabled?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-material.ts:32](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L32)

深度写覆盖；null/省略表示沿用视口配置

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`depthWriteEnabled`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#depthwriteenabled)

***

### envMapIntensity?

> `optional` **envMapIntensity?**: `number`

Defined in: [src/material/mesh-standard-material.ts:39](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L39)

与 `reflectionIntensity` 分开：后者只作用于**旧的单采样反射路径**
（`reflectionTexture` + `HAS_MATERIAL_REFLECTION`）。

***

### instanceColorAlpha?

> `optional` **instanceColorAlpha?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:72](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L72)

是否把每实例颜色 alpha 乘进最终 alpha（默认 false，需配合 USE_INSTANCE_COLOR_ALPHA）

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`instanceColorAlpha`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#instancecoloralpha)

***

### lightmapColorSpace?

> `optional` **lightmapColorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/mesh-standard-material.ts:33](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L33)

lightmap 输入空间；默认 SRGB（烘焙产物通常是 sRGB）

***

### lightmapIntensity?

> `optional` **lightmapIntensity?**: `number`

Defined in: [src/material/mesh-standard-material.ts:31](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L31)

lightmap 强度（默认 1），写在材质 UBO 的预留区首 float

***

### lightmapTexture?

> `optional` **lightmapTexture?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:29](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L29)

***

### localClipPlanes?

> `optional` **localClipPlanes?**: readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:90](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L90)

对象本地空间裁剪平面（普通网格=模型空间、蒙皮=骨架空间、实例批=批内本地空间）。
是否非空决定 `USE_CLIP_PLANES_LOCAL` 变体（会额外输出 `positionObject` varying）。

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`localClipPlanes`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#localclipplanes)

***

### metallic

> **metallic**: `number`

Defined in: [src/material/mesh-standard-material.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L25)

***

### metallicRoughnessTexture

> **metallicRoughnessTexture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L23)

***

### name

> **name**: `string`

Defined in: [src/material/abstract-material.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L25)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`name`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#name)

***

### normalTexture

> **normalTexture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:22](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L22)

***

### opacity

> **opacity**: `number`

Defined in: [src/material/abstract-material.ts:29](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L29)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`opacity`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#opacity)

***

### reflectionIntensity

> **reflectionIntensity**: `number`

Defined in: [src/material/mesh-standard-material.ts:28](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L28)

***

### reflectionTexture

> **reflectionTexture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L27)

***

### roughness

> **roughness**: `number`

Defined in: [src/material/mesh-standard-material.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L26)

***

### side

> **side**: [`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

Defined in: [src/material/abstract-mesh-material.ts:70](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L70)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`side`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#side)

***

### stencilMode?

> `optional` **stencilMode?**: [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-material.ts:40](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L40)

语义化模板模式（默认 NONE）

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`stencilMode`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#stencilmode)

***

### stencilReference?

> `optional` **stencilReference?**: `number`

Defined in: [src/material/abstract-material.ts:42](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L42)

动态模板参考值（0-255，默认 1），不改变管线

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`stencilReference`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#stencilreference)

***

### transparent

> **transparent**: `boolean`

Defined in: [src/material/abstract-material.ts:30](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L30)

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`transparent`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#transparent)

***

### useEnvironment?

> `optional` **useEnvironment?**: `boolean`

Defined in: [src/material/mesh-standard-material.ts:46](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L46)

需要 `scene.config.environment` 同时存在，否则贡献为 0。

开启后：镜面走 split-sum（预过滤 cube × BRDF LUT），漫反射走 SH9，
且 AO 只乘间接光；`reflectionIntensity` 作为环境强度。

***

### vertexColorAlpha?

> `optional` **vertexColorAlpha?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:79](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L79)

是否把顶点色 alpha 乘进最终 alpha（默认 false，需配合 USE_VERTEX_COLOR_ALPHA）

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`vertexColorAlpha`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#vertexcoloralpha)

***

### vertexColors?

> `optional` **vertexColors?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:77](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L77)

是否启用几何体自带的每顶点颜色（默认 true）。
仅在 `geometry.hasVertexColors` 成立时生效；关闭后可忽略导入资产里的 COLOR_0。

#### Inherited from

[`AbstractMeshMaterialConfig`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md).[`vertexColors`](../../abstract-mesh-material/interfaces/AbstractMeshMaterialConfig.md#vertexcolors)
