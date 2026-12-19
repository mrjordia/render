[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-material](../README.md) / ParticleMaterial

# Class: ParticleMaterial

Defined in: [src/particle/particle-material.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-material.ts#L26)

粒子材质（P2）：使用专用 `particle/vertex|fragment` 着色器。

与 PointsMaterial 的关系：复用其 UBO / 采样器 / 贴图绑定与 `pointSize` / `sizeMode`，
仅把着色器入口换成 `particle/*`，并新增两个编译开关：
 - `USE_ROTATION`：读取 `instanceMisc.x` 旋转 billboard；
 - `USE_WORLD_SPACE`：跳过 `transform.world`（位置已在世界空间）。

默认 `transparent = true`，粒子进入透明队列。

## Extends

- [`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md)

## Constructors

### Constructor

> **new ParticleMaterial**(`config?`): `ParticleMaterial`

Defined in: [src/particle/particle-material.ts:31](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-material.ts#L31)

#### Parameters

##### config?

`Partial`\<[`ParticleMaterialConfig`](../interfaces/ParticleMaterialConfig.md)\> = `{}`

#### Returns

`ParticleMaterial`

#### Overrides

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`constructor`](../../../material/points-material/classes/PointsMaterial.md#constructor)

## Properties

### \_bindGroup

> **\_bindGroup**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBindGroup`\> = `null`

Defined in: [src/material/abstract-material.ts:171](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L171)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`_bindGroup`](../../../material/points-material/classes/PointsMaterial.md#_bindgroup)

***

### blend

> **blend**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:168](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L168)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`blend`](../../../material/points-material/classes/PointsMaterial.md#blend)

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:167](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L167)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`enabled`](../../../material/points-material/classes/PointsMaterial.md#enabled)

***

### id

> `readonly` **id**: `string`

Defined in: [src/material/abstract-material.ts:166](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L166)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`id`](../../../material/points-material/classes/PointsMaterial.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/material/abstract-material.ts:165](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L165)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`name`](../../../material/points-material/classes/PointsMaterial.md#name)

***

### renderOrder

> **renderOrder**: `number` = `0`

Defined in: [src/material/abstract-material.ts:169](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L169)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`renderOrder`](../../../material/points-material/classes/PointsMaterial.md#renderorder)

***

### BINDING\_SAMPLER

> `readonly` `static` **BINDING\_SAMPLER**: `1` = `1`

Defined in: [src/material/abstract-material.ts:208](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L208)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`BINDING_SAMPLER`](../../../material/points-material/classes/PointsMaterial.md#binding_sampler)

***

### BINDING\_SAMPLER\_KEY

> `readonly` `static` **BINDING\_SAMPLER\_KEY**: `"bindingMaterialSampler"` = `'bindingMaterialSampler'`

Defined in: [src/material/abstract-material.ts:209](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L209)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`BINDING_SAMPLER_KEY`](../../../material/points-material/classes/PointsMaterial.md#binding_sampler_key)

***

### BINDING\_TEXTURE\_ALBEDO

> `readonly` `static` **BINDING\_TEXTURE\_ALBEDO**: `2` = `2`

Defined in: [src/material/points-material.ts:33](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L33)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`BINDING_TEXTURE_ALBEDO`](../../../material/points-material/classes/PointsMaterial.md#binding_texture_albedo)

***

### BINDING\_TEXTURE\_ALBEDO\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_ALBEDO\_KEY**: `"bindingMaterialTextureAlbedo"` = `'bindingMaterialTextureAlbedo'`

Defined in: [src/material/points-material.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L34)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`BINDING_TEXTURE_ALBEDO_KEY`](../../../material/points-material/classes/PointsMaterial.md#binding_texture_albedo_key)

***

### BINDING\_UBO

> `readonly` `static` **BINDING\_UBO**: `0` = `0`

Defined in: [src/material/abstract-material.ts:206](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L206)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`BINDING_UBO`](../../../material/points-material/classes/PointsMaterial.md#binding_ubo)

***

### BINDING\_UBO\_KEY

> `readonly` `static` **BINDING\_UBO\_KEY**: `"bindingMaterialUbo"` = `'bindingMaterialUbo'`

Defined in: [src/material/abstract-material.ts:207](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L207)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`BINDING_UBO_KEY`](../../../material/points-material/classes/PointsMaterial.md#binding_ubo_key)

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`albedoColor`](../../../material/points-material/classes/PointsMaterial.md#albedocolor)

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`albedoColorSpace`](../../../material/points-material/classes/PointsMaterial.md#albedocolorspace)

***

### bindGroup

#### Get Signature

> **get** **bindGroup**(): `GPUBindGroup`

Defined in: [src/material/abstract-material.ts:345](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L345)

##### Returns

`GPUBindGroup`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`bindGroup`](../../../material/points-material/classes/PointsMaterial.md#bindgroup)

***

### bindGroupLayout

#### Get Signature

> **get** **bindGroupLayout**(): `GPUBindGroupLayout`

Defined in: [src/material/abstract-material.ts:473](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L473)

##### Returns

`GPUBindGroupLayout`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`bindGroupLayout`](../../../material/points-material/classes/PointsMaterial.md#bindgrouplayout)

***

### bindGroupLayoutDescriptor

#### Get Signature

> **get** **bindGroupLayoutDescriptor**(): `GPUBindGroupLayoutDescriptor`

Defined in: [src/material/abstract-material.ts:413](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L413)

##### Returns

`GPUBindGroupLayoutDescriptor`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`bindGroupLayoutDescriptor`](../../../material/points-material/classes/PointsMaterial.md#bindgrouplayoutdescriptor)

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`blendMode`](../../../material/points-material/classes/PointsMaterial.md#blendmode)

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

[`ShaderMaterial`](../../../material/shader-material/classes/ShaderMaterial.md).[`colorWrite`](../../../material/shader-material/classes/ShaderMaterial.md#colorwrite)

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

[`ShaderMaterial`](../../../material/shader-material/classes/ShaderMaterial.md).[`depthCompare`](../../../material/shader-material/classes/ShaderMaterial.md#depthcompare)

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

[`ShaderMaterial`](../../../material/shader-material/classes/ShaderMaterial.md).[`depthWriteEnabled`](../../../material/shader-material/classes/ShaderMaterial.md#depthwriteenabled)

***

### featureKey

#### Get Signature

> **get** **featureKey**(): `string`

Defined in: [src/material/abstract-material.ts:263](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L263)

惰性计算的管线特征签名

##### Returns

`string`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`featureKey`](../../../material/points-material/classes/PointsMaterial.md#featurekey)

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

[`ShaderMaterial`](../../../material/shader-material/classes/ShaderMaterial.md).[`fogEnabled`](../../../material/shader-material/classes/ShaderMaterial.md#fogenabled)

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

[`ShaderMaterial`](../../../material/shader-material/classes/ShaderMaterial.md).[`opacity`](../../../material/shader-material/classes/ShaderMaterial.md#opacity)

***

### pointSize

#### Get Signature

> **get** **pointSize**(): `number`

Defined in: [src/material/points-material.ts:111](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L111)

##### Returns

`number`

#### Set Signature

> **set** **pointSize**(`v`): `void`

Defined in: [src/material/points-material.ts:112](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L112)

##### Parameters

###### v

`number`

##### Returns

`void`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`pointSize`](../../../material/points-material/classes/PointsMaterial.md#pointsize)

***

### pointTexture

#### Get Signature

> **get** **pointTexture**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/points-material.ts:121](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L121)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Set Signature

> **set** **pointTexture**(`tex`): `void`

Defined in: [src/material/points-material.ts:122](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L122)

##### Parameters

###### tex

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

##### Returns

`void`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`pointTexture`](../../../material/points-material/classes/PointsMaterial.md#pointtexture)

***

### rotationEnabled

#### Get Signature

> **get** **rotationEnabled**(): `boolean`

Defined in: [src/particle/particle-material.ts:37](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-material.ts#L37)

##### Returns

`boolean`

#### Set Signature

> **set** **rotationEnabled**(`value`): `void`

Defined in: [src/particle/particle-material.ts:41](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-material.ts#L41)

##### Parameters

###### value

`boolean`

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`sharedBindGroupLayoutSignature`](../../../material/points-material/classes/PointsMaterial.md#sharedbindgrouplayoutsignature)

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`sharedPipelineKey`](../../../material/points-material/classes/PointsMaterial.md#sharedpipelinekey)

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

[`ShaderMaterial`](../../../material/shader-material/classes/ShaderMaterial.md).[`side`](../../../material/shader-material/classes/ShaderMaterial.md#side)

***

### sizeMode

#### Get Signature

> **get** **sizeMode**(): [`POINT_SIZE_MODE`](../../../constant/enumerations/POINT_SIZE_MODE.md)

Defined in: [src/material/points-material.ts:116](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L116)

##### Returns

[`POINT_SIZE_MODE`](../../../constant/enumerations/POINT_SIZE_MODE.md)

#### Set Signature

> **set** **sizeMode**(`m`): `void`

Defined in: [src/material/points-material.ts:117](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L117)

##### Parameters

###### m

[`POINT_SIZE_MODE`](../../../constant/enumerations/POINT_SIZE_MODE.md)

##### Returns

`void`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`sizeMode`](../../../material/points-material/classes/PointsMaterial.md#sizemode)

***

### stencilEnabled

#### Get Signature

> **get** **stencilEnabled**(): `boolean`

Defined in: [src/material/abstract-material.ts:674](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L674)

是否启用模板（NONE 之外的所有模式）

##### Returns

`boolean`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`stencilEnabled`](../../../material/points-material/classes/PointsMaterial.md#stencilenabled)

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

[`ShaderMaterial`](../../../material/shader-material/classes/ShaderMaterial.md).[`stencilMode`](../../../material/shader-material/classes/ShaderMaterial.md#stencilmode)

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

[`ShaderMaterial`](../../../material/shader-material/classes/ShaderMaterial.md).[`stencilReference`](../../../material/shader-material/classes/ShaderMaterial.md#stencilreference)

***

### topology

#### Get Signature

> **get** **topology**(): [`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

Defined in: [src/material/points-material.ts:43](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L43)

##### Returns

[`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`topology`](../../../material/points-material/classes/PointsMaterial.md#topology)

***

### uniformBufferRes

#### Get Signature

> **get** **uniformBufferRes**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

Defined in: [src/material/abstract-material.ts:692](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L692)

当前材质 UBO 资源；尚未创建时为 `null`。低层子类通常绑定到 group 3 binding 0 或自定义 UBO 槽位。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`uniformBufferRes`](../../../material/points-material/classes/PointsMaterial.md#uniformbufferres)

***

### version

#### Get Signature

> **get** **version**(): `number`

Defined in: [src/material/abstract-material.ts:238](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L238)

##### Returns

`number`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`version`](../../../material/points-material/classes/PointsMaterial.md#version)

***

### worldSpace

#### Get Signature

> **get** **worldSpace**(): `boolean`

Defined in: [src/particle/particle-material.ts:47](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-material.ts#L47)

##### Returns

`boolean`

#### Set Signature

> **set** **worldSpace**(`value`): `void`

Defined in: [src/particle/particle-material.ts:51](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-material.ts#L51)

##### Parameters

###### value

`boolean`

##### Returns

`void`

## Methods

### destroy()

> **destroy**(`destroyTex?`): `void`

Defined in: [src/material/points-material.ts:130](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L130)

销毁材质并释放其自有 GPU 资源。

#### Parameters

##### destroyTex?

`boolean` = `false`

#### Returns

`void`

#### Remarks

基类释放材质 UBO、BindGroup 布局与 `ShaderPublic`；低层子类覆盖时应先释放自己创建的
GPU 资源（额外 UBO / 采样器等），最后调用 `super.destroy()`。共享贴图归调用方所有，
不应在此处销毁。

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`destroy`](../../../material/points-material/classes/PointsMaterial.md#destroy)

***

### getShaderCode()

> **getShaderCode**(`_geometry`, `context?`): `string`

Defined in: [src/particle/particle-material.ts:61](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-material.ts#L61)

返回当前几何体 / 颜色上下文对应的完整 WGSL 源码。

#### Parameters

##### \_geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

当前可渲染几何体（用于按几何能力生成变体）

##### context?

[`MaterialShaderContext`](../../../material/material-shader-context/interfaces/MaterialShaderContext.md)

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`getShaderCode`](../../../material/points-material/classes/PointsMaterial.md#getshadercode)

***

### getShaderDefines()

> **getShaderDefines**(`geometry`, `context?`): `string`[]

Defined in: [src/material/points-material.ts:60](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/points-material.ts#L60)

返回当前几何体 / 颜色上下文下 `getShaderCode` 使用的 define 列表（用于管线诊断输出）。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

##### context?

[`MaterialShaderContext`](../../../material/material-shader-context/interfaces/MaterialShaderContext.md)

#### Returns

`string`[]

#### Remarks

默认返回空数组。覆盖 `getShaderCode` 的内置 / 自定义材质应同步覆盖本方法，
使 `PipelineManager` 在创建管线失败时能报告完整的 define 组合。

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`getShaderDefines`](../../../material/points-material/classes/PointsMaterial.md#getshaderdefines)

***

### getShadowShaderSource()

> **getShadowShaderSource**(`geometry`): [`MaterialShadowShaderSource`](../../../material/material-shadow/interfaces/MaterialShadowShaderSource.md) \| `null`

Defined in: [src/material/abstract-material.ts:793](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L793)

可选：返回该材质自定义阴影投射着色器来源（`null` 表示使用引擎标准阴影管线）。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

当前投射体几何（可用于按几何能力生成变体）

#### Returns

[`MaterialShadowShaderSource`](../../../material/material-shadow/interfaces/MaterialShadowShaderSource.md) \| `null`

#### Remarks

默认返回 `null`，内置材质与 `MaterialExtension` 均不覆盖。`ShaderMaterial` 在提供
`shadow` 配置时覆盖本方法。返回对象的 `signature` 会进入阴影 Pass 的管线缓存键；
自定义阴影 shader 只能访问阴影 Pass 既有绑定组（group 0 阴影矩阵、group 1 骨骼）与
几何顶点属性，不能访问主渲染材质 group 3 的 uniform / 贴图。

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`getShadowShaderSource`](../../../material/points-material/classes/PointsMaterial.md#getshadowshadersource)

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`invalidateBindGroup`](../../../material/points-material/classes/PointsMaterial.md#invalidatebindgroup)

***

### invalidateBindGroupLayout()

> **invalidateBindGroupLayout**(): `void`

Defined in: [src/material/abstract-material.ts:404](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L404)

使 BindGroupLayout 也失效（子类若动态增删 / 变更绑定点集合时调用）。

#### Returns

`void`

#### Remarks

与 [invalidateBindGroup](../../../material/abstract-material/classes/AbstractMaterial.md#invalidatebindgroup) 的区别：本方法释放布局资源并清空共享布局引用，
下一次创建 BindGroup 时会按新的 `bindGroupLayoutDescriptor` / 共享布局重新构建；
一般仅改变绑定资源、不改变绑定点集合的材质只需调用 `invalidateBindGroup()`。

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`invalidateBindGroupLayout`](../../../material/points-material/classes/PointsMaterial.md#invalidatebindgrouplayout)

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`invalidateFeatureKey`](../../../material/points-material/classes/PointsMaterial.md#invalidatefeaturekey)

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

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`needsUpdate`](../../../material/points-material/classes/PointsMaterial.md#needsupdate)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/material/abstract-material.ts:851](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L851)

设备丢失恢复后重建材质 GPU 状态。
Uniform Buffer 由 ResourceManager 统一重建，这里重新上传参数并失效旧 BindGroup。

#### Returns

`void`

#### Remarks

独占布局会被释放并在下次创建 BindGroup 时重建；共享布局资源由 ResourceManager
原地重建，这里保留引用与引用计数，避免设备恢复后共享缓存失联。

低层子类覆盖时：先重建自己额外创建的 GPU 资源并回放当前 CPU 数据，再调用
`super.recreate()`；非独占贴图不得在这里销毁或重建，由资产 / 调用方负责。

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`recreate`](../../../material/points-material/classes/PointsMaterial.md#recreate)

***

### clearSharedLayoutCache()

> `static` **clearSharedLayoutCache**(): `void`

Defined in: [src/material/abstract-material.ts:869](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L869)

释放在进程内共享的材质绑定布局缓存（引擎销毁时调用）。

#### Returns

`void`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`clearSharedLayoutCache`](../../../material/points-material/classes/PointsMaterial.md#clearsharedlayoutcache)

***

### recreateAll()

> `static` **recreateAll**(): `void`

Defined in: [src/material/abstract-material.ts:874](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L874)

设备丢失恢复时重建全部已创建材质

#### Returns

`void`

#### Inherited from

[`PointsMaterial`](../../../material/points-material/classes/PointsMaterial.md).[`recreateAll`](../../../material/points-material/classes/PointsMaterial.md#recreateall)
