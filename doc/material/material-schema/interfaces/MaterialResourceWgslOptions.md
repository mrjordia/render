[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialResourceWgslOptions

# Interface: MaterialResourceWgslOptions

Defined in: [src/material/material-schema.ts:202](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L202)

生成材质资源 WGSL 声明的选项。

## Extends

- [`MaterialUniformWgslOptions`](MaterialUniformWgslOptions.md)

## Properties

### bindGroup?

> `optional` **bindGroup?**: `number`

Defined in: [src/material/material-schema.ts:193](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L193)

绑定组索引，默认 `MATERIAL_BIND_GROUP_INDEX.MATERIAL`（3）。

#### Inherited from

[`MaterialUniformWgslOptions`](MaterialUniformWgslOptions.md).[`bindGroup`](MaterialUniformWgslOptions.md#bindgroup)

***

### binding?

> `optional` **binding?**: `number`

Defined in: [src/material/material-schema.ts:195](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L195)

参数 UBO 绑定槽位，默认 `MATERIAL_BINDING_SLOT.EXTENSION_UBO`（8）。

#### Inherited from

[`MaterialUniformWgslOptions`](MaterialUniformWgslOptions.md).[`binding`](MaterialUniformWgslOptions.md#binding)

***

### defaultSamplerVariableName?

> `optional` **defaultSamplerVariableName?**: `string`

Defined in: [src/material/material-schema.ts:216](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L216)

非空时在 binding 1 生成默认采样器声明（变量名为该值）。

#### Remarks

内置材质已通过 `common/binding/texture-sampler`（变量名 `textureSampler`）声明 binding 1，
扩展场景应保持默认不生成，避免重复声明。

***

### includeUniforms?

> `optional` **includeUniforms?**: `boolean`

Defined in: [src/material/material-schema.ts:204](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L204)

是否生成 uniform 声明，默认 true。

***

### samplerVariablePrefix?

> `optional` **samplerVariablePrefix?**: `string`

Defined in: [src/material/material-schema.ts:208](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L208)

采样器变量名前缀（默认空字符串）；生成变量名为 `前缀 + 贴图名 + Sampler`。

***

### structName?

> `optional` **structName?**: `string`

Defined in: [src/material/material-schema.ts:189](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L189)

生成的 WGSL 结构体名，默认 `MaterialParams`。

#### Inherited from

[`MaterialUniformWgslOptions`](MaterialUniformWgslOptions.md).[`structName`](MaterialUniformWgslOptions.md#structname)

***

### textureVariablePrefix?

> `optional` **textureVariablePrefix?**: `string`

Defined in: [src/material/material-schema.ts:206](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L206)

贴图变量名前缀（默认空字符串）；生成变量名为 `前缀 + 贴图名`。

***

### variableName?

> `optional` **variableName?**: `string`

Defined in: [src/material/material-schema.ts:191](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L191)

生成的 uniform 变量名，默认 `materialParams`。

#### Inherited from

[`MaterialUniformWgslOptions`](MaterialUniformWgslOptions.md).[`variableName`](MaterialUniformWgslOptions.md#variablename)
