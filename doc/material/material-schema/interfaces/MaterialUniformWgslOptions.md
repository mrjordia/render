[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialUniformWgslOptions

# Interface: MaterialUniformWgslOptions

Defined in: [src/material/material-schema.ts:187](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L187)

生成材质 uniform WGSL 声明的选项。

## Extended by

- [`MaterialResourceWgslOptions`](MaterialResourceWgslOptions.md)

## Properties

### bindGroup?

> `optional` **bindGroup?**: `number`

Defined in: [src/material/material-schema.ts:193](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L193)

绑定组索引，默认 `MATERIAL_BIND_GROUP_INDEX.MATERIAL`（3）。

***

### binding?

> `optional` **binding?**: `number`

Defined in: [src/material/material-schema.ts:195](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L195)

参数 UBO 绑定槽位，默认 `MATERIAL_BINDING_SLOT.EXTENSION_UBO`（8）。

***

### structName?

> `optional` **structName?**: `string`

Defined in: [src/material/material-schema.ts:189](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L189)

生成的 WGSL 结构体名，默认 `MaterialParams`。

***

### variableName?

> `optional` **variableName?**: `string`

Defined in: [src/material/material-schema.ts:191](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L191)

生成的 uniform 变量名，默认 `materialParams`。
