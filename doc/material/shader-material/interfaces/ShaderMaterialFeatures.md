[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/shader-material](../README.md) / ShaderMaterialFeatures

# Interface: ShaderMaterialFeatures

Defined in: [src/material/shader-material.ts:105](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L105)

`ShaderMaterial` 引擎特性声明。

## Properties

### fragment?

> `optional` **fragment?**: [`ShaderMaterialFragmentFeatures`](ShaderMaterialFragmentFeatures.md)

Defined in: [src/material/shader-material.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L109)

片元阶段特性（`colorOutput` 默认 `'engine'`）

***

### vertex?

> `optional` **vertex?**: [`ShaderMaterialVertexFeatures`](ShaderMaterialVertexFeatures.md)

Defined in: [src/material/shader-material.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L107)

顶点阶段特性（全部默认 `false`）
