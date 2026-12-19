[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/shader-material](../README.md) / ShaderMaterialVertexFeatures

# Interface: ShaderMaterialVertexFeatures

Defined in: [src/material/shader-material.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L64)

`ShaderMaterial` 顶点阶段可选引擎特性声明。

## Remarks

每个为 `true` 的标志都表示用户 shader **确实声明/使用了对应顶点属性**：
引擎会先校验当前几何体是否具备该特性（不满足时抛出明确错误并由 `PipelineManager`
记录诊断），满足后追加对应编译开关。

## Properties

### instanceColor?

> `optional` **instanceColor?**: `boolean`

Defined in: [src/material/shader-material.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L70)

每实例颜色（`USE_INSTANCE_COLOR`；要求 `geometry.isInstanced && geometry.hasInstanceColor`）

***

### instancing?

> `optional` **instancing?**: `boolean`

Defined in: [src/material/shader-material.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L68)

实例化（`USE_INSTANCING`；要求 `geometry.isInstanced`，可使用 `instanceMatrix0..3`）

***

### skinning?

> `optional` **skinning?**: `boolean`

Defined in: [src/material/shader-material.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L66)

蒙皮（`USE_SKINNING`；要求 `geometry.isSkinned`，可使用 `jointsLocation` / `weightsLocation`）

***

### tangents?

> `optional` **tangents?**: `boolean`

Defined in: [src/material/shader-material.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L74)

切线（`USE_TANGENT`；要求 `geometry.hasTangents`，可使用 `tangentLocation`）

***

### uv2?

> `optional` **uv2?**: `boolean`

Defined in: [src/material/shader-material.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L76)

第二套 UV（`USE_UV2`；要求 `geometry.hasUv2 === true`，可使用 `uv2Location`）

***

### vertexColors?

> `optional` **vertexColors?**: `boolean`

Defined in: [src/material/shader-material.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L72)

每顶点颜色（`USE_VERTEX_COLOR`；要求 `geometry.hasVertexColors`，可使用 `vertexColorLocation`）
