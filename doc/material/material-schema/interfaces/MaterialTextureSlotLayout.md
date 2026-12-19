[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialTextureSlotLayout

# Interface: MaterialTextureSlotLayout

Defined in: [src/material/material-schema.ts:147](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L147)

编译后的自定义贴图槽布局。

## Properties

### binding

> `readonly` **binding**: `number`

Defined in: [src/material/material-schema.ts:153](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L153)

贴图绑定槽位（9..12）

***

### colorSpace?

> `readonly` `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/material-schema.ts:165](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L165)

颜色空间元数据

***

### hasCustomSampler

> `readonly` **hasCustomSampler**: `boolean`

Defined in: [src/material/material-schema.ts:157](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L157)

是否声明了自定义采样器

***

### kind

> `readonly` **kind**: [`MaterialTextureKind`](../type-aliases/MaterialTextureKind.md)

Defined in: [src/material/material-schema.ts:151](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L151)

贴图维度

***

### name

> `readonly` **name**: `string`

Defined in: [src/material/material-schema.ts:149](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L149)

贴图名（WGSL 标识符）

***

### samplerBinding

> `readonly` **samplerBinding**: `number`

Defined in: [src/material/material-schema.ts:155](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L155)

采样器绑定槽位（默认共享采样器 1，或自定义采样器 13..16）

***

### samplerDescriptor

> `readonly` **samplerDescriptor**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUSamplerDescriptor`\>

Defined in: [src/material/material-schema.ts:163](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L163)

自定义采样器描述（归一化副本；无自定义采样器时为 null）

***

### samplerType?

> `readonly` `optional` **samplerType?**: `GPUSamplerBindingType`

Defined in: [src/material/material-schema.ts:159](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L159)

自定义采样器布局类型（无自定义采样器时为 undefined）

***

### texture

> `readonly` **texture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/material-schema.ts:161](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L161)

贴图资源（只读引用，材质不拥有）
