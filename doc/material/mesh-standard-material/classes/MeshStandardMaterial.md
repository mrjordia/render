[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/mesh-standard-material](../README.md) / MeshStandardMaterial

# Class: MeshStandardMaterial

Defined in: [src/material/mesh-standard-material.ts:63](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L63)

标准 PBR 材质（metalness-roughness）。

## Remarks

支持法线 / AO / 金属粗糙度等贴图；开启 `useEnvironment` 后走 IBL：
镜面用 split-sum（预过滤 cube × BRDF LUT），漫反射用 SH9（需 `scene.config.environment`）。

支持全部 `MaterialExtension` 钩子：`vertexPosition`、`vertexNormal`、`vertexWorldPosition`、
`fragmentAlbedo`、`fragmentNormal`、`fragmentSurface`、`fragmentAfterLit`、`fragmentBeforeOutput`。
使用 group 3 binding 0（材质 UBO）、1（默认采样器）、2..7（albedo / normal / metallicRoughness /
ao / reflection cube / lightmap），扩展槽位见 `MATERIAL_BIND_GROUP_INDEX`。
扩展契约见 `AbstractMeshMaterial`。

## Extends

- [`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md)

## Constructors

### Constructor

> **new MeshStandardMaterial**(`config?`): `MeshStandardMaterial`

Defined in: [src/material/mesh-standard-material.ts:98](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L98)

#### Parameters

##### config?

`Partial`\<[`MeshStandardMaterialConfig`](../interfaces/MeshStandardMaterialConfig.md)\> = `{}`

#### Returns

`MeshStandardMaterial`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`constructor`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#constructor)

## Properties

### \_bindGroup

> **\_bindGroup**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBindGroup`\> = `null`

Defined in: [src/material/abstract-material.ts:171](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L171)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`_bindGroup`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#_bindgroup)

***

### blend

> **blend**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:168](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L168)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`blend`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#blend)

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:167](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L167)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`enabled`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#enabled)

***

### id

> `readonly` **id**: `string`

Defined in: [src/material/abstract-material.ts:166](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L166)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`id`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/material/abstract-material.ts:165](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L165)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`name`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#name)

***

### renderOrder

> **renderOrder**: `number` = `0`

Defined in: [src/material/abstract-material.ts:169](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L169)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`renderOrder`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#renderorder)

***

### BINDING\_SAMPLER

> `readonly` `static` **BINDING\_SAMPLER**: `1` = `1`

Defined in: [src/material/abstract-material.ts:208](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L208)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_SAMPLER`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_sampler)

***

### BINDING\_SAMPLER\_KEY

> `readonly` `static` **BINDING\_SAMPLER\_KEY**: `"bindingMaterialSampler"` = `'bindingMaterialSampler'`

Defined in: [src/material/abstract-material.ts:209](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L209)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_SAMPLER_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_sampler_key)

***

### BINDING\_TEXTURE\_ALBEDO

> `readonly` `static` **BINDING\_TEXTURE\_ALBEDO**: `2` = `2`

Defined in: [src/material/abstract-mesh-material.ts:282](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L282)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_TEXTURE_ALBEDO`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_texture_albedo)

***

### BINDING\_TEXTURE\_ALBEDO\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_ALBEDO\_KEY**: `"bindingMaterialTextureAlbedo"` = `'bindingMaterialTextureAlbedo'`

Defined in: [src/material/abstract-mesh-material.ts:283](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L283)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_TEXTURE_ALBEDO_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_texture_albedo_key)

***

### BINDING\_TEXTURE\_AO

> `readonly` `static` **BINDING\_TEXTURE\_AO**: `5` = `5`

Defined in: [src/material/mesh-standard-material.ts:90](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L90)

***

### BINDING\_TEXTURE\_AO\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_AO\_KEY**: `"bindingMaterialTextureAO"` = `'bindingMaterialTextureAO'`

Defined in: [src/material/mesh-standard-material.ts:91](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L91)

***

### BINDING\_TEXTURE\_LIGHTMAP

> `readonly` `static` **BINDING\_TEXTURE\_LIGHTMAP**: `7` = `7`

Defined in: [src/material/mesh-standard-material.ts:95](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L95)

***

### BINDING\_TEXTURE\_LIGHTMAP\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_LIGHTMAP\_KEY**: `"bindingMaterialTextureLightmap"` = `'bindingMaterialTextureLightmap'`

Defined in: [src/material/mesh-standard-material.ts:96](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L96)

***

### BINDING\_TEXTURE\_METALLIC\_ROUGHNESS

> `readonly` `static` **BINDING\_TEXTURE\_METALLIC\_ROUGHNESS**: `4` = `4`

Defined in: [src/material/mesh-standard-material.ts:88](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L88)

***

### BINDING\_TEXTURE\_METALLIC\_ROUGHNESS\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_METALLIC\_ROUGHNESS\_KEY**: `"bindingMaterialTextureMetallicRoughness"` = `'bindingMaterialTextureMetallicRoughness'`

Defined in: [src/material/mesh-standard-material.ts:89](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L89)

***

### BINDING\_TEXTURE\_NORMAL

> `readonly` `static` **BINDING\_TEXTURE\_NORMAL**: `3` = `3`

Defined in: [src/material/mesh-standard-material.ts:86](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L86)

***

### BINDING\_TEXTURE\_NORMAL\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_NORMAL\_KEY**: `"bindingMaterialTextureNormal"` = `'bindingMaterialTextureNormal'`

Defined in: [src/material/mesh-standard-material.ts:87](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L87)

***

### BINDING\_TEXTURE\_REFLECTION

> `readonly` `static` **BINDING\_TEXTURE\_REFLECTION**: `6` = `6`

Defined in: [src/material/mesh-standard-material.ts:92](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L92)

***

### BINDING\_TEXTURE\_REFLECTION\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_REFLECTION\_KEY**: `"bindingMaterialTextureReflection"` = `'bindingMaterialTextureReflection'`

Defined in: [src/material/mesh-standard-material.ts:93](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L93)

***

### BINDING\_UBO

> `readonly` `static` **BINDING\_UBO**: `0` = `0`

Defined in: [src/material/abstract-material.ts:206](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L206)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_UBO`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_ubo)

***

### BINDING\_UBO\_KEY

> `readonly` `static` **BINDING\_UBO\_KEY**: `"bindingMaterialUbo"` = `'bindingMaterialUbo'`

Defined in: [src/material/abstract-material.ts:207](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L207)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_UBO_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_ubo_key)

***

### INSTANCE\_COLOR\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_COLOR\_LOCATION\_KEY**: `"instanceColor"` = `INSTANCE_SHADER_KEYS.COLOR`

Defined in: [src/material/abstract-mesh-material.ts:290](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L290)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_COLOR_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_color_location_key)

***

### INSTANCE\_MATRIX\_0\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_0\_LOCATION\_KEY**: `"instanceMatrix0"` = `INSTANCE_SHADER_KEYS.MATRIX_0`

Defined in: [src/material/abstract-mesh-material.ts:286](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L286)

实例矩阵 4 列与实例颜色的 shader location 占位符键

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_MATRIX_0_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_matrix_0_location_key)

***

### INSTANCE\_MATRIX\_1\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_1\_LOCATION\_KEY**: `"instanceMatrix1"` = `INSTANCE_SHADER_KEYS.MATRIX_1`

Defined in: [src/material/abstract-mesh-material.ts:287](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L287)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_MATRIX_1_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_matrix_1_location_key)

***

### INSTANCE\_MATRIX\_2\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_2\_LOCATION\_KEY**: `"instanceMatrix2"` = `INSTANCE_SHADER_KEYS.MATRIX_2`

Defined in: [src/material/abstract-mesh-material.ts:288](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L288)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_MATRIX_2_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_matrix_2_location_key)

***

### INSTANCE\_MATRIX\_3\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_3\_LOCATION\_KEY**: `"instanceMatrix3"` = `INSTANCE_SHADER_KEYS.MATRIX_3`

Defined in: [src/material/abstract-mesh-material.ts:289](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L289)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_MATRIX_3_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_matrix_3_location_key)

## Accessors

### albedoColor

#### Get Signature

> **get** **albedoColor**(): [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/material/abstract-material.ts:480](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L480)

##### Returns

[`Color3`](../../../math/color3/classes/Color3.md)

#### Set Signature

> **set** **albedoColor**(`color`): `void`

Defined in: [src/material/abstract-material.ts:559](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L559)

##### Parameters

###### color

[`Color3`](../../../math/color3/classes/Color3.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`albedoColor`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#albedocolor)

***

### albedoColorSpace

#### Get Signature

> **get** **albedoColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/abstract-material.ts:483](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L483)

albedoColor 的输入颜色空间。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

#### Set Signature

> **set** **albedoColorSpace**(`value`): `void`

Defined in: [src/material/abstract-material.ts:485](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L485)

##### Parameters

###### value

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`albedoColorSpace`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#albedocolorspace)

***

### albedoTexture

#### Get Signature

> **get** **albedoTexture**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:139](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L139)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Set Signature

> **set** **albedoTexture**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:140](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L140)

##### Parameters

###### v

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

##### Returns

`void`

***

### aoTexture

#### Get Signature

> **get** **aoTexture**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:160](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L160)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Set Signature

> **set** **aoTexture**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:161](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L161)

##### Parameters

###### v

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

##### Returns

`void`

***

### bindGroup

#### Get Signature

> **get** **bindGroup**(): `GPUBindGroup`

Defined in: [src/material/abstract-material.ts:345](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L345)

##### Returns

`GPUBindGroup`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`bindGroup`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#bindgroup)

***

### bindGroupLayout

#### Get Signature

> **get** **bindGroupLayout**(): `GPUBindGroupLayout`

Defined in: [src/material/abstract-material.ts:473](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L473)

##### Returns

`GPUBindGroupLayout`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`bindGroupLayout`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#bindgrouplayout)

***

### bindGroupLayoutDescriptor

#### Get Signature

> **get** **bindGroupLayoutDescriptor**(): `GPUBindGroupLayoutDescriptor`

Defined in: [src/material/abstract-material.ts:413](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L413)

##### Returns

`GPUBindGroupLayoutDescriptor`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`bindGroupLayoutDescriptor`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#bindgrouplayoutdescriptor)

***

### blendMode

#### Get Signature

> **get** **blendMode**(): [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/material/abstract-material.ts:620](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L620)

混合模式（仅在 `blend = true` 时生效）。
变化会改变管线特征签名，触发一次管线重建。

##### Returns

[`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

#### Set Signature

> **set** **blendMode**(`mode`): `void`

Defined in: [src/material/abstract-material.ts:624](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L624)

##### Parameters

###### mode

[`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`blendMode`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#blendmode)

***

### clipEpsilon

#### Get Signature

> **get** **clipEpsilon**(): `number`

Defined in: [src/material/abstract-mesh-material.ts:492](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L492)

裁剪边缘 epsilon（世界单位，用于抑制共面 z-fighting）

##### Returns

`number`

#### Set Signature

> **set** **clipEpsilon**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:494](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L494)

##### Parameters

###### value

`number`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clipEpsilon`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clipepsilon)

***

### clipIntersection

#### Get Signature

> **get** **clipIntersection**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:482](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L482)

多平面组合语义：false=并集（任一平面外即丢弃），true=交集（全部平面外才丢弃）

##### Returns

`boolean`

#### Set Signature

> **set** **clipIntersection**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:485](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L485)

切换组合语义只写 uniform，不重建管线

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clipIntersection`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clipintersection)

***

### clipPlanes

#### Get Signature

> **get** **clipPlanes**(): readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:410](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L410)

世界空间裁剪平面（只读视图；移动平面后请调用 [updateClipPlanes](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#updateclipplanes)）

##### Returns

readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

#### Set Signature

> **set** **clipPlanes**(`planes`): `void`

Defined in: [src/material/abstract-mesh-material.ts:417](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L417)

设置世界空间裁剪平面。
仅"空 ↔ 非空"切换会失效管线特征签名（产生/移除 `USE_CLIP_PLANES_WORLD` 变体）；
平面数量与数值变化只写 uniform，不会重建管线。

##### Parameters

###### planes

readonly [`Plane`](../../../math/plane/classes/Plane.md)[] \| `null` \| `undefined`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clipplanes)

***

### colorWrite

#### Get Signature

> **get** **colorWrite**(): `boolean`

Defined in: [src/material/abstract-material.ts:635](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L635)

是否写入颜色（默认 true）。
`false` 时管线 `writeMask = 0`，适合模板遮罩/封口 mask 趟：只写深度/模板，不写颜色。
变化会改变管线特征签名。

##### Returns

`boolean`

#### Set Signature

> **set** **colorWrite**(`value`): `void`

Defined in: [src/material/abstract-material.ts:639](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L639)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`colorWrite`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#colorwrite)

***

### depthCompare

#### Get Signature

> **get** **depthCompare**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-material.ts:652](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L652)

深度比较覆盖。
- null（默认）：沿用视口 `depthOptions.depthCompare`；
- 其他值：该材质使用自己的比较函数（如 mask 趟用 `LESS`、封口面用 `ALWAYS`）。

变化会改变管线特征签名。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

#### Set Signature

> **set** **depthCompare**(`value`): `void`

Defined in: [src/material/abstract-material.ts:656](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L656)

##### Parameters

###### value

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`depthCompare`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#depthcompare)

***

### depthWriteEnabled

#### Get Signature

> **get** **depthWriteEnabled**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-material.ts:606](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L606)

深度写覆盖。
- null（默认）：沿用视口 `depthOptions.depthWriteEnabled`；
- false：适合半透明粒子/特效，避免互相深度裁剪；
- true：强制写入深度。

变化会改变管线特征签名（缓存键），触发一次管线重建。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

#### Set Signature

> **set** **depthWriteEnabled**(`value`): `void`

Defined in: [src/material/abstract-material.ts:610](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L610)

##### Parameters

###### value

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`depthWriteEnabled`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#depthwriteenabled)

***

### envMapIntensity

#### Get Signature

> **get** **envMapIntensity**(): `number`

Defined in: [src/material/mesh-standard-material.ts:194](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L194)

IBL 环境强度（只影响 `USE_IBL` 分支）。

##### Returns

`number`

#### Set Signature

> **set** **envMapIntensity**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:195](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L195)

##### Parameters

###### v

`number`

##### Returns

`void`

***

### extensionNames

#### Get Signature

> **get** **extensionNames**(): readonly `string`[]

Defined in: [src/material/abstract-mesh-material.ts:599](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L599)

当前已挂载扩展名称（按注册顺序）。

##### Returns

readonly `string`[]

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`extensionNames`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#extensionnames)

***

### featureKey

#### Get Signature

> **get** **featureKey**(): `string`

Defined in: [src/material/abstract-material.ts:263](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L263)

惰性计算的管线特征签名

##### Returns

`string`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`featureKey`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#featurekey)

***

### fogEnabled

#### Get Signature

> **get** **fogEnabled**(): `boolean`

Defined in: [src/material/abstract-material.ts:585](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L585)

##### Returns

`boolean`

#### Set Signature

> **set** **fogEnabled**(`value`): `void`

Defined in: [src/material/abstract-material.ts:592](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L592)

材质级雾开关。
关闭后该材质编译出的着色器不包含雾代码（不定义 `USE_FOG`），
因此会改变管线特征签名并触发一次管线重建；用于 UI / 线框等需要排除雾的物体。

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`fogEnabled`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#fogenabled)

***

### hasLocalClipPlanes

#### Get Signature

> **get** **hasLocalClipPlanes**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:479](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L479)

是否启用对象本地空间裁剪（对应编译开关 `USE_CLIP_PLANES_LOCAL`）

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`hasLocalClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#haslocalclipplanes)

***

### hasWorldClipPlanes

#### Get Signature

> **get** **hasWorldClipPlanes**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:476](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L476)

是否启用世界空间裁剪（对应编译开关 `USE_CLIP_PLANES_WORLD`）

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`hasWorldClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#hasworldclipplanes)

***

### instanceColorAlpha

#### Get Signature

> **get** **instanceColorAlpha**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:371](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L371)

每实例颜色 alpha 开关。
开启后片元会把 `instanceColor.a` 乘进最终 alpha（并在接近 0 时 discard）；
会改变管线特征签名，需与 `geometry.hasInstanceColor` 同时成立才生效。

##### Returns

`boolean`

#### Set Signature

> **set** **instanceColorAlpha**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:375](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L375)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`instanceColorAlpha`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instancecoloralpha)

***

### lightmapColorSpace

#### Get Signature

> **get** **lightmapColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/mesh-standard-material.ts:197](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L197)

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

#### Set Signature

> **set** **lightmapColorSpace**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:198](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L198)

##### Parameters

###### v

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

##### Returns

`void`

***

### lightmapIntensity

#### Get Signature

> **get** **lightmapIntensity**(): `number`

Defined in: [src/material/mesh-standard-material.ts:190](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L190)

##### Returns

`number`

#### Set Signature

> **set** **lightmapIntensity**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:191](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L191)

##### Parameters

###### v

`number`

##### Returns

`void`

***

### lightmapTexture

#### Get Signature

> **get** **lightmapTexture**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:183](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L183)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Set Signature

> **set** **lightmapTexture**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:184](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L184)

##### Parameters

###### v

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

##### Returns

`void`

***

### localClipPlanes

#### Get Signature

> **get** **localClipPlanes**(): readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:422](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L422)

对象本地空间裁剪平面（只读视图）

##### Returns

readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

#### Set Signature

> **set** **localClipPlanes**(`planes`): `void`

Defined in: [src/material/abstract-mesh-material.ts:425](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L425)

设置对象本地空间裁剪平面（语义同 [clipPlanes](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clipplanes)，影响 `USE_CLIP_PLANES_LOCAL`）

##### Parameters

###### planes

readonly [`Plane`](../../../math/plane/classes/Plane.md)[] \| `null` \| `undefined`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`localClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#localclipplanes)

***

### metallic

#### Get Signature

> **get** **metallic**(): `number`

Defined in: [src/material/mesh-standard-material.ts:174](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L174)

##### Returns

`number`

#### Set Signature

> **set** **metallic**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:175](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L175)

##### Parameters

###### v

`number`

##### Returns

`void`

***

### metallicRoughnessTexture

#### Get Signature

> **get** **metallicRoughnessTexture**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:153](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L153)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Set Signature

> **set** **metallicRoughnessTexture**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:154](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L154)

##### Parameters

###### v

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

##### Returns

`void`

***

### normalTexture

#### Get Signature

> **get** **normalTexture**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:146](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L146)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Set Signature

> **set** **normalTexture**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:147](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L147)

##### Parameters

###### v

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

##### Returns

`void`

***

### opacity

#### Get Signature

> **get** **opacity**(): `number`

Defined in: [src/material/abstract-material.ts:571](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L571)

##### Returns

`number`

#### Set Signature

> **set** **opacity**(`opacity`): `void`

Defined in: [src/material/abstract-material.ts:564](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L564)

##### Parameters

###### opacity

`number`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`opacity`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#opacity)

***

### reflectionIntensity

#### Get Signature

> **get** **reflectionIntensity**(): `number`

Defined in: [src/material/mesh-standard-material.ts:180](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L180)

##### Returns

`number`

#### Set Signature

> **set** **reflectionIntensity**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:181](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L181)

##### Parameters

###### v

`number`

##### Returns

`void`

***

### reflectionTexture

#### Get Signature

> **get** **reflectionTexture**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/mesh-standard-material.ts:167](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L167)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Set Signature

> **set** **reflectionTexture**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:168](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L168)

##### Parameters

###### v

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

##### Returns

`void`

***

### roughness

#### Get Signature

> **get** **roughness**(): `number`

Defined in: [src/material/mesh-standard-material.ts:177](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L177)

##### Returns

`number`

#### Set Signature

> **set** **roughness**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:178](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L178)

##### Parameters

###### v

`number`

##### Returns

`void`

***

### sharedBindGroupLayoutSignature

#### Get Signature

> **get** **sharedBindGroupLayoutSignature**(): `string` \| `null`

Defined in: [src/material/abstract-material.ts:327](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L327)

当前共享绑定布局签名；未使用共享布局（或尚未创建绑定）时为 `null`。

##### Returns

`string` \| `null`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`sharedBindGroupLayoutSignature`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#sharedbindgrouplayoutsignature)

***

### sharedPipelineKey

#### Get Signature

> **get** **sharedPipelineKey**(): `string` \| `null`

Defined in: [src/material/abstract-material.ts:320](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L320)

可选共享管线键：返回非空字符串时，管线缓存按该键跨材质实例共享，
而不是按 `material.id` + `version` 独立缓存。

##### Remarks

默认返回 `null`（每个材质实例独立管线，保持既有行为）。
基于 schema 的新材质（如 `ShaderMaterial`）可覆盖本 getter 返回由
shader 内容 / defines / features / 布局签名组成的稳定程序签名；
相同键要求 shader 源码、`featureKey`、绑定布局槽位与管线状态完全一致，
且任何影响管线的修订都必须改变该键或 `featureKey`。

##### Returns

`string` \| `null`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`sharedPipelineKey`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#sharedpipelinekey)

***

### side

#### Get Signature

> **get** **side**(): [`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

Defined in: [src/material/abstract-material.ts:573](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L573)

##### Returns

[`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

#### Set Signature

> **set** **side**(`value`): `void`

Defined in: [src/material/abstract-material.ts:579](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L579)

面朝向（决定 cullMode）。变化会触发管线重建。
供多趟绘制变体使用（如封口 mask 趟需要画背面 → `MESH_MATERIAL_SIDE.BACK`）。

##### Parameters

###### value

[`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`side`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#side)

***

### stencilEnabled

#### Get Signature

> **get** **stencilEnabled**(): `boolean`

Defined in: [src/material/abstract-material.ts:674](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L674)

是否启用模板（NONE 之外的所有模式）

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`stencilEnabled`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#stencilenabled)

***

### stencilMode

#### Get Signature

> **get** **stencilMode**(): [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-material.ts:663](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L663)

语义化模板模式（进入管线特征签名）

##### Returns

[`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

#### Set Signature

> **set** **stencilMode**(`mode`): `void`

Defined in: [src/material/abstract-material.ts:667](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L667)

##### Parameters

###### mode

[`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`stencilMode`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#stencilmode)

***

### stencilReference

#### Get Signature

> **get** **stencilReference**(): `number`

Defined in: [src/material/abstract-material.ts:683](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L683)

动态模板参考值（0-255）。
WebGPU 通过 `RenderPassEncoder.setStencilReference` 按 draw 设置，
因此修改它 **不会** 重建管线。

##### Returns

`number`

#### Set Signature

> **set** **stencilReference**(`value`): `void`

Defined in: [src/material/abstract-material.ts:687](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L687)

##### Parameters

###### value

`number`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`stencilReference`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#stencilreference)

***

### topology

#### Get Signature

> **get** **topology**(): [`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

Defined in: [src/material/abstract-mesh-material.ts:362](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L362)

网格材质默认使用三角形列表拓扑；特殊拓扑请继承 `AbstractMaterial` 并返回对应 `TOPOLOGY`。

##### Returns

[`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`topology`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#topology)

***

### uniformBufferRes

#### Get Signature

> **get** **uniformBufferRes**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

Defined in: [src/material/abstract-material.ts:692](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L692)

当前材质 UBO 资源；尚未创建时为 `null`。低层子类通常绑定到 group 3 binding 0 或自定义 UBO 槽位。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`uniformBufferRes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#uniformbufferres)

***

### useEnvironment

#### Get Signature

> **get** **useEnvironment**(): `boolean`

Defined in: [src/material/mesh-standard-material.ts:206](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L206)

IBL 开关：改变会切换 shader define（`USE_IBL`），因此要失效管线特征签名。

##### Returns

`boolean`

#### Set Signature

> **set** **useEnvironment**(`v`): `void`

Defined in: [src/material/mesh-standard-material.ts:207](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L207)

##### Parameters

###### v

`boolean`

##### Returns

`void`

***

### version

#### Get Signature

> **get** **version**(): `number`

Defined in: [src/material/abstract-material.ts:238](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L238)

##### Returns

`number`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`version`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#version)

***

### vertexColorAlpha

#### Get Signature

> **get** **vertexColorAlpha**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:399](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L399)

是否把顶点色 alpha 乘进最终 alpha（默认 false）。
只有 `vertexColors` 生效且材质透明时才有实际效果；切换会重建一次管线。

##### Returns

`boolean`

#### Set Signature

> **set** **vertexColorAlpha**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:403](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L403)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`vertexColorAlpha`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#vertexcoloralpha)

***

### vertexColors

#### Get Signature

> **get** **vertexColors**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:385](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L385)

是否启用几何体自带的每顶点颜色（默认 true）。
仅在几何体 `hasVertexColors` 时生效（`USE_VERTEX_COLOR`）；切换会重建一次管线。

##### Returns

`boolean`

#### Set Signature

> **set** **vertexColors**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:389](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L389)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`vertexColors`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#vertexcolors)

## Methods

### addClipPlane()

> **addClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:429](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L429)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`addClipPlane`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#addclipplane)

***

### addExtension()

> **addExtension**\<`TState`\>(`extension`): [`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

Defined in: [src/material/abstract-mesh-material.ts:613](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L613)

添加材质扩展。

#### Type Parameters

##### TState

`TState` = `unknown`

#### Parameters

##### extension

[`MaterialExtension`](../../material-extension/interfaces/MaterialExtension.md)\<`TState`\>

扩展定义（挂载后视为不可变）

#### Returns

[`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

扩展操作句柄；失败返回 `null`

#### Remarks

- 重复名称 / 归一化后标识符冲突 / 资源字段或贴图名冲突 / schema 非法时告警并返回 `null`；
- 当前材质不支持的钩子告警并忽略该钩子；
- 成功后会重建扩展 WGSL 与资源布局，并使 `featureKey` / BindGroupLayout 失效。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`addExtension`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#addextension)

***

### addLocalClipPlane()

> **addLocalClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:452](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L452)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`addLocalClipPlane`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#addlocalclipplane)

***

### clearClipPlanes()

> **clearClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:445](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L445)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clearClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clearclipplanes)

***

### clearLocalClipPlanes()

> **clearLocalClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:468](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L468)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clearLocalClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clearlocalclipplanes)

***

### clone()

> **clone**(): `MeshStandardMaterial`

Defined in: [src/material/mesh-standard-material.ts:336](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L336)

复制材质：贴图按引用共享、裁剪平面数组复制、PBR 参数与渲染状态一并复制。
变体拥有独立 UBO/BindGroup；销毁变体时不会销毁共享贴图。

#### Returns

`MeshStandardMaterial`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clone`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clone)

***

### createPassVariant()

> **createPassVariant**(`overrides?`): [`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md)

Defined in: [src/material/abstract-mesh-material.ts:583](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L583)

生成绘制趟变体：复制本材质并覆盖管线/排序状态。
变体拥有独立 UBO 与 BindGroup，但共享贴图；销毁时调用 `destroy()`（不会销毁共享贴图）。

典型用法（封口 mask 趟）：
```ts
const mask = material.createPassVariant({
    side: MESH_MATERIAL_SIDE.BACK,
    colorWrite: false, blend: false,
    depthWriteEnabled: false, depthCompare: DEPTH_COMPARE_MODE.LESS,
    stencilMode: STENCIL_PASS_MODE.MASK_WRITE, renderOrder: 1000,
});
```

#### Parameters

##### overrides?

[`MaterialPassVariantOverrides`](../../abstract-mesh-material/interfaces/MaterialPassVariantOverrides.md) = `{}`

#### Returns

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`createPassVariant`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#createpassvariant)

***

### destroy()

> **destroy**(`destroyTextures?`): `void`

Defined in: [src/material/mesh-standard-material.ts:373](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L373)

销毁：先通知剩余扩展 detach 并释放扩展 UBO / 采样器资源与扩展记录，再调用基类销毁。

#### Parameters

##### destroyTextures?

`boolean` = `false`

#### Returns

`void`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`destroy`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#destroy)

***

### getExtension()

> **getExtension**\<`TState`\>(`name`): [`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

Defined in: [src/material/abstract-mesh-material.ts:635](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L635)

按名称获取扩展操作句柄；不存在返回 `null`。

#### Type Parameters

##### TState

`TState` = `unknown`

#### Parameters

##### name

`string`

#### Returns

[`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`getExtension`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#getextension)

***

### getShaderCode()

> **getShaderCode**(`geometry`, `context?`): `string`

Defined in: [src/material/mesh-standard-material.ts:249](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L249)

返回当前几何体 / 颜色上下文对应的完整 WGSL 源码。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

当前可渲染几何体（用于按几何能力生成变体）

##### context?

[`MaterialShaderContext`](../../material-shader-context/interfaces/MaterialShaderContext.md)

当前视口颜色管理上下文

#### Returns

`string`

#### Remarks

低层子类契约：
- 在编译 / 预处理前设置本次变体所需的自定义 `ShaderPublic` 占位符（顶点属性 location、自定义 binding 等）；
- 使用 `ShaderManager.get(...)` 或 `ShaderPreprocessor.process(source, defines, this._shaderPublic)` 生成最终 WGSL；
- 参与引擎颜色管理时，按 `context` 使用 `collectOutputDefines(defines, context)` 追加 `OUTPUT_*` define，
  并在 shader 中调用对应 helper（如 `finalizeColor`）或自行按约定完成转换；
- 返回值只依赖当前几何体 / 上下文 / 管线特征，不能包含每帧变化的 uniform 数值。

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`getShaderCode`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#getshadercode)

***

### getShaderDefines()

> **getShaderDefines**(`geometry`, `context?`): `string`[]

Defined in: [src/material/mesh-standard-material.ts:245](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/mesh-standard-material.ts#L245)

返回当前几何体 / 颜色上下文下 `getShaderCode` 使用的 define 列表（用于管线诊断输出）。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

##### context?

[`MaterialShaderContext`](../../material-shader-context/interfaces/MaterialShaderContext.md)

#### Returns

`string`[]

#### Remarks

默认返回空数组。覆盖 `getShaderCode` 的内置 / 自定义材质应同步覆盖本方法，
使 `PipelineManager` 在创建管线失败时能报告完整的 define 组合。

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`getShaderDefines`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#getshaderdefines)

***

### getShadowShaderSource()

> **getShadowShaderSource**(`geometry`): [`MaterialShadowShaderSource`](../../material-shadow/interfaces/MaterialShadowShaderSource.md) \| `null`

Defined in: [src/material/abstract-material.ts:793](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L793)

可选：返回该材质自定义阴影投射着色器来源（`null` 表示使用引擎标准阴影管线）。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

当前投射体几何（可用于按几何能力生成变体）

#### Returns

[`MaterialShadowShaderSource`](../../material-shadow/interfaces/MaterialShadowShaderSource.md) \| `null`

#### Remarks

默认返回 `null`，内置材质与 `MaterialExtension` 均不覆盖。`ShaderMaterial` 在提供
`shadow` 配置时覆盖本方法。返回对象的 `signature` 会进入阴影 Pass 的管线缓存键；
自定义阴影 shader 只能访问阴影 Pass 既有绑定组（group 0 阴影矩阵、group 1 骨骼）与
几何顶点属性，不能访问主渲染材质 group 3 的 uniform / 贴图。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`getShadowShaderSource`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#getshadowshadersource)

***

### invalidateBindGroup()

> **invalidateBindGroup**(): `void`

Defined in: [src/material/abstract-material.ts:277](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L277)

使缓存的 BindGroup 失效（保留绑定布局）。

#### Returns

`void`

#### Remarks

仅用于绑定资源替换（贴图 / UBO 数据源等）而不改变 shader define / 管线状态的场景；
布局与管线缓存继续复用。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`invalidateBindGroup`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#invalidatebindgroup)

***

### invalidateBindGroupLayout()

> **invalidateBindGroupLayout**(): `void`

Defined in: [src/material/abstract-material.ts:404](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L404)

使 BindGroupLayout 也失效（子类若动态增删 / 变更绑定点集合时调用）。

#### Returns

`void`

#### Remarks

与 [invalidateBindGroup](../../abstract-material/classes/AbstractMaterial.md#invalidatebindgroup) 的区别：本方法释放布局资源并清空共享布局引用，
下一次创建 BindGroup 时会按新的 `bindGroupLayoutDescriptor` / 共享布局重新构建；
一般仅改变绑定资源、不改变绑定点集合的材质只需调用 `invalidateBindGroup()`。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`invalidateBindGroupLayout`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#invalidatebindgrouplayout)

***

### invalidateFeatureKey()

> **invalidateFeatureKey**(): `void`

Defined in: [src/material/abstract-material.ts:289](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L289)

使管线特征签名失效。

#### Returns

`void`

#### Remarks

会改变 shader define / WGSL 变体 / 管线状态的材质属性变化（`side`、`fogEnabled`、
深度 / 模板 / 顶点色 / 裁剪开关、贴图有无及颜色空间等）必须调用。
下一次读取 `featureKey` 会重新计算，PipelineManager 将按新签名重建管线并回收旧管线。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`invalidateFeatureKey`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#invalidatefeaturekey)

***

### needsUpdate()

> **needsUpdate**(): `void`

Defined in: [src/material/abstract-material.ts:302](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L302)

标记材质需要更新：递增 `version` 并失效 `featureKey` 与 BindGroup。

#### Returns

`void`

#### Remarks

PipelineManager 的管线缓存键包含非共享材质的 `version` 与 `featureKey`；
调用后下一次绘制会创建新管线并回收该材质旧管线缓存。
共享管线材质（`sharedPipelineKey !== null`）不按实例 `version` 分桶，
需将修订信息包含在 `sharedPipelineKey` 或 `featureKey` 中。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`needsUpdate`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#needsupdate)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:1238](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L1238)

设备丢失恢复：基础材质资源重建后，重新创建扩展 UBO 并回放当前扩展 uniform 数据。

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`recreate`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#recreate)

***

### removeClipPlane()

> **removeClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:437](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L437)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`removeClipPlane`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#removeclipplane)

***

### removeExtension()

> **removeExtension**(`name`): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:623](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L623)

按名称移除已挂载扩展；找到并移除返回 `true`。

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`removeExtension`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#removeextension)

***

### removeLocalClipPlane()

> **removeLocalClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:460](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L460)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`removeLocalClipPlane`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#removelocalclipplane)

***

### updateClipPlanes()

> **updateClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:505](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L505)

平面数值被外部修改后手动刷新 uniform（例如每帧移动剖切面）。
只上传数据，不重建管线、不失效 BindGroup。

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`updateClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#updateclipplanes)

***

### clearSharedLayoutCache()

> `static` **clearSharedLayoutCache**(): `void`

Defined in: [src/material/abstract-material.ts:869](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L869)

释放在进程内共享的材质绑定布局缓存（引擎销毁时调用）。

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clearSharedLayoutCache`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clearsharedlayoutcache)

***

### recreateAll()

> `static` **recreateAll**(): `void`

Defined in: [src/material/abstract-material.ts:874](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L874)

设备丢失恢复时重建全部已创建材质

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`recreateAll`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#recreateall)
