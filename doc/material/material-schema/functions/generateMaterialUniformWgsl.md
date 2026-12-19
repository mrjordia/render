[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / generateMaterialUniformWgsl

# Function: generateMaterialUniformWgsl()

> **generateMaterialUniformWgsl**(`layout`, `options?`): `string`

Defined in: [src/material/material-schema.ts:592](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L592)

生成材质 uniform 的 WGSL 结构体与 binding 声明。

## Parameters

### layout

[`MaterialUniformLayout`](../interfaces/MaterialUniformLayout.md)

### options?

[`MaterialUniformWgslOptions`](../interfaces/MaterialUniformWgslOptions.md) = `{}`

## Returns

`string`

## Remarks

空布局返回空字符串。生成声明使用固定 group 3 binding 8（可通过选项覆盖），
结构体字段顺序与偏移遵循 WGSL uniform 布局，与 [MaterialUniformWriter](../classes/MaterialUniformWriter.md) 字节布局一致。
