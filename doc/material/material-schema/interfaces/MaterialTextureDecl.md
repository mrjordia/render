[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialTextureDecl

# Interface: MaterialTextureDecl

Defined in: [src/material/material-schema.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L103)

单个自定义贴图槽声明。

## Properties

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/material-schema.ts:123](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L123)

输入颜色空间元数据（默认 undefined）。

#### Remarks

仅进入布局签名 / featureKey 供上层生成 define 与文档说明；
引擎不会自动对自定义贴图做 sRGB 解码，shader 需自行调用颜色转换函数。

***

### kind?

> `optional` **kind?**: [`MaterialTextureKind`](../type-aliases/MaterialTextureKind.md)

Defined in: [src/material/material-schema.ts:105](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L105)

贴图维度，默认 `'2d'`。

***

### sampler?

> `optional` **sampler?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUSamplerDescriptor`\>

Defined in: [src/material/material-schema.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L115)

可选自定义采样器描述；省略 / null 时使用 group 3 binding 1 的默认共享采样器。

#### Remarks

提供该字段时会占用绑定 [MATERIAL\_BINDING\_SLOT](../../../constant/enumerations/MATERIAL_BINDING_SLOT.md).CUSTOM_SAMPLER_START + 槽位下标；
含 `compare` 的采样器按 comparison 采样器布局创建。

***

### texture?

> `optional` **texture?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/material-schema.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L107)

贴图资源；缺失时回退引擎默认空纹理。材质不拥有该贴图。
