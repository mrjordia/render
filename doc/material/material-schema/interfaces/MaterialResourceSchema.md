[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialResourceSchema

# Interface: MaterialResourceSchema

Defined in: src/material/material-schema.ts:136

材质扩展 / 自定义材质资源 schema。

## Properties

### textures?

> `optional` **textures?**: `Readonly`\<`Record`\<`string`, [`MaterialTextureDecl`](MaterialTextureDecl.md)\>\>

Defined in: src/material/material-schema.ts:140

自定义贴图声明（最多 4 个，写入 binding 9..12）

***

### uniforms?

> `optional` **uniforms?**: `Readonly`\<`Record`\<`string`, [`MaterialUniformFieldDecl`](MaterialUniformFieldDecl.md)\>\>

Defined in: src/material/material-schema.ts:138

扩展 / 自定义参数 uniform 声明（写入 binding 8 的独立 UBO）
