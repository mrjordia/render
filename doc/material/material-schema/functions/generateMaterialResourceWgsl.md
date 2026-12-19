[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / generateMaterialResourceWgsl

# Function: generateMaterialResourceWgsl()

> **generateMaterialResourceWgsl**(`compiled`, `options?`): `string`

Defined in: [src/material/material-schema.ts:720](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L720)

生成材质扩展 / 自定义材质资源的 WGSL 声明（uniform + 自定义贴图 / 采样器）。

## Parameters

### compiled

[`CompiledMaterialResourceSchema`](../interfaces/CompiledMaterialResourceSchema.md)

### options?

[`MaterialResourceWgslOptions`](../interfaces/MaterialResourceWgslOptions.md) = `{}`

## Returns

`string`

## Remarks

- uniform 声明见 [generateMaterialUniformWgsl](generateMaterialUniformWgsl.md)（无字段时不生成）；
- 每个贴图生成变量 `prefix + 贴图名`，自定义采样器生成变量 `prefix + 贴图名 + Sampler`；
- 未声明自定义采样器的贴图使用 group 3 binding 1 默认采样器：内置材质可通过
  `common/binding/texture-sampler` 使用 `textureSampler`；自定义材质可设置
  `defaultSamplerVariableName` 生成 binding 1 声明，或自行 include 同名 chunk；
- 生成的变量名冲突时抛错。
