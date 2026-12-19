[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/material-hooks](../README.md) / MaterialHookContract

# Interface: MaterialHookContract

Defined in: src/material/material-hooks.ts:37

单个材质扩展钩子的契约描述。

## Properties

### define

> `readonly` **define**: `string`

Defined in: src/material/material-hooks.ts:41

启用该钩子时由材质生成的 define 名（内置 shader 中通过 `#ifdef` 判断）

***

### description

> `readonly` **description**: `string`

Defined in: src/material/material-hooks.ts:57

语义、可访问数据与限制说明

***

### functionName

> `readonly` **functionName**: `string`

Defined in: src/material/material-hooks.ts:43

内置 shader 调用的组合函数名（扩展组合器需生成同名函数）

***

### materials

> `readonly` **materials**: readonly [`MaterialHookMaterialKind`](../type-aliases/MaterialHookMaterialKind.md)[]

Defined in: src/material/material-hooks.ts:55

支持该钩子的内置材质

***

### name

> `readonly` **name**: [`MaterialHookName`](../type-aliases/MaterialHookName.md)

Defined in: src/material/material-hooks.ts:39

钩子名称

***

### paramName

> `readonly` **paramName**: `string`

Defined in: src/material/material-hooks.ts:47

钩子函数参数名（扩展钩子函数体可直接引用）

***

### paramType

> `readonly` **paramType**: `"vec3f"` \| `"vec4f"`

Defined in: src/material/material-hooks.ts:49

钩子函数参数类型

***

### returnType

> `readonly` **returnType**: `"vec3f"` \| `"vec4f"`

Defined in: src/material/material-hooks.ts:51

钩子函数返回类型

***

### space

> `readonly` **space**: `string`

Defined in: src/material/material-hooks.ts:53

输入 / 输出所在空间与颜色空间说明

***

### wgslSignature

> `readonly` **wgslSignature**: `string`

Defined in: src/material/material-hooks.ts:45

组合函数的 WGSL 签名
