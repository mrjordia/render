[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialUniformFieldDecl

# Interface: MaterialUniformFieldDecl

Defined in: src/material/material-schema.ts:39

单个材质 uniform 字段声明。

## Properties

### type

> **type**: [`MaterialUniformType`](../type-aliases/MaterialUniformType.md)

Defined in: src/material/material-schema.ts:41

字段类型（决定 WGSL 类型、对齐与大小）。

***

### value?

> `optional` **value?**: [`MaterialUniformInput`](../type-aliases/MaterialUniformInput.md)

Defined in: src/material/material-schema.ts:43

可选默认值；省略时按 0 初始化。
