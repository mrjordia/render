[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / compileMaterialUniformSchema

# Function: compileMaterialUniformSchema()

> **compileMaterialUniformSchema**(`schema?`): [`MaterialUniformLayout`](../interfaces/MaterialUniformLayout.md)

Defined in: [src/material/material-schema.ts:366](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L366)

编译材质 uniform schema。

## Parameters

### schema?

[`MaterialUniformSchema`](../type-aliases/MaterialUniformSchema.md) = `{}`

uniform schema（可省略）

## Returns

[`MaterialUniformLayout`](../interfaces/MaterialUniformLayout.md)

编译后的布局

## Remarks

字段按声明顺序、遵循 WGSL uniform 地址空间对齐规则计算偏移：
`f32/i32/u32` 对齐 4；`vec2` 对齐 8；`vec3`/`vec4`/`mat3`/`mat4` 对齐 16；
`vec3` 大小 12、`mat3` 大小 48、`mat4` 大小 64。
UBO 缓冲大小按 16 字节向上取整；非空 schema 超过 [MATERIAL\_CUSTOM\_UBO\_MAX\_BYTES](../../../constant/variables/MATERIAL_CUSTOM_UBO_MAX_BYTES.md) 时抛错。
