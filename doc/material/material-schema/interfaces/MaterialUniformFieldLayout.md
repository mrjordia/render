[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialUniformFieldLayout

# Interface: MaterialUniformFieldLayout

Defined in: [src/material/material-schema.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L56)

编译后的材质 uniform 字段布局（WGSL uniform 地址空间规则）。

## Properties

### alignment

> `readonly` **alignment**: `number`

Defined in: [src/material/material-schema.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L66)

字段对齐字节数

***

### componentCount

> `readonly` **componentCount**: `number`

Defined in: [src/material/material-schema.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L68)

分量数量（标量 1 / 向量 2..4 / mat3 9 / mat4 16）

***

### defaultValue?

> `readonly` `optional` **defaultValue?**: `number` \| readonly `number`[]

Defined in: [src/material/material-schema.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L70)

编译后的默认值（标量为 number，向量 / 矩阵为分量数组）；未提供默认值时为 undefined

***

### name

> `readonly` **name**: `string`

Defined in: [src/material/material-schema.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L58)

字段名（WGSL 标识符）

***

### offset

> `readonly` **offset**: `number`

Defined in: [src/material/material-schema.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L62)

字段相对 UBO 起点的字节偏移

***

### size

> `readonly` **size**: `number`

Defined in: [src/material/material-schema.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L64)

字段占用字节数（不含后续对齐填充）

***

### type

> `readonly` **type**: [`MaterialUniformType`](../type-aliases/MaterialUniformType.md)

Defined in: [src/material/material-schema.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L60)

字段类型
