[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialUniformLayout

# Interface: MaterialUniformLayout

Defined in: [src/material/material-schema.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L77)

编译后的材质 uniform 布局。

## Properties

### alignment

> `readonly` **alignment**: `number`

Defined in: [src/material/material-schema.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L88)

WGSL 结构体对齐（字段最大对齐；空 schema 为 0）

***

### fieldMap

> `readonly` **fieldMap**: `ReadonlyMap`\<`string`, [`MaterialUniformFieldLayout`](MaterialUniformFieldLayout.md)\>

Defined in: [src/material/material-schema.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L81)

字段名到布局的映射

***

### fields

> `readonly` **fields**: readonly [`MaterialUniformFieldLayout`](MaterialUniformFieldLayout.md)[]

Defined in: [src/material/material-schema.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L79)

按声明顺序排列的字段布局

***

### signature

> `readonly` **signature**: `string`

Defined in: [src/material/material-schema.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L90)

确定性布局签名，可参与材质 featureKey / 管线缓存标识

***

### size

> `readonly` **size**: `number`

Defined in: [src/material/material-schema.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L86)

UBO 缓冲大小（字节），按 16 字节向上取整；空 schema 为 0。
WGSL 结构体本身大小由字段自然布局决定，缓冲可大于结构体。
