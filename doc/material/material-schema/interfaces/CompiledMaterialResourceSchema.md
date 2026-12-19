[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / CompiledMaterialResourceSchema

# Interface: CompiledMaterialResourceSchema

Defined in: [src/material/material-schema.ts:172](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L172)

编译后的材质资源 schema。

## Properties

### signature

> `readonly` **signature**: `string`

Defined in: [src/material/material-schema.ts:180](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L180)

确定性资源布局签名（不含贴图资源身份，仅包含 schema 与状态元数据）

***

### textureMap

> `readonly` **textureMap**: `ReadonlyMap`\<`string`, [`MaterialTextureSlotLayout`](MaterialTextureSlotLayout.md)\>

Defined in: [src/material/material-schema.ts:178](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L178)

贴图名到槽位的映射

***

### textures

> `readonly` **textures**: readonly [`MaterialTextureSlotLayout`](MaterialTextureSlotLayout.md)[]

Defined in: [src/material/material-schema.ts:176](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L176)

按槽位下标排列的贴图布局

***

### uniforms

> `readonly` **uniforms**: [`MaterialUniformLayout`](MaterialUniformLayout.md)

Defined in: [src/material/material-schema.ts:174](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L174)

编译后的 uniform 布局
