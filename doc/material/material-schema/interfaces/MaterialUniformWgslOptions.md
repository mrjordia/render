[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialUniformWgslOptions

# Interface: MaterialUniformWgslOptions

Defined in: src/material/material-schema.ts:187

生成材质 uniform WGSL 声明的选项。

## Extended by

- [`MaterialResourceWgslOptions`](MaterialResourceWgslOptions.md)

## Properties

### bindGroup?

> `optional` **bindGroup?**: `number`

Defined in: src/material/material-schema.ts:193

绑定组索引，默认 `MATERIAL_BIND_GROUP_INDEX.MATERIAL`（3）。

***

### binding?

> `optional` **binding?**: `number`

Defined in: src/material/material-schema.ts:195

参数 UBO 绑定槽位，默认 `MATERIAL_BINDING_SLOT.EXTENSION_UBO`（8）。

***

### structName?

> `optional` **structName?**: `string`

Defined in: src/material/material-schema.ts:189

生成的 WGSL 结构体名，默认 `MaterialParams`。

***

### variableName?

> `optional` **variableName?**: `string`

Defined in: src/material/material-schema.ts:191

生成的 uniform 变量名，默认 `materialParams`。
