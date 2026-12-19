[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialUniformFieldDecl

# Interface: MaterialUniformFieldDecl

Defined in: [src/material/material-schema.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L39)

单个材质 uniform 字段声明。

## Properties

### type

> **type**: [`MaterialUniformType`](../type-aliases/MaterialUniformType.md)

Defined in: [src/material/material-schema.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L41)

字段类型（决定 WGSL 类型、对齐与大小）。

***

### value?

> `optional` **value?**: [`MaterialUniformInput`](../type-aliases/MaterialUniformInput.md)

Defined in: [src/material/material-schema.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L43)

可选默认值；省略时按 0 初始化。
