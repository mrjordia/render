[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialUniformInput

# Type Alias: MaterialUniformInput

> **MaterialUniformInput** = `number` \| `ArrayLike`\<`number`\> \| \{ `elements`: `ArrayLike`\<`number`\>; \}

Defined in: [src/material/material-schema.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L30)

写入材质 uniform 字段的输入值。

## Remarks

- 标量字段使用 `number`；
- 向量 / 矩阵字段使用 `ArrayLike<number>` 或带 `elements` 的数学类型（`Vector3` / `Matrix33` / `Matrix44` 等）；
- 矩阵按列主序读取，与 WGSL `mat3x3<f32>` / `mat4x4<f32>` 的列布局一致；
- 分量数量必须与字段类型严格匹配，浮点值必须有限，整数类型必须为对应范围整数。
