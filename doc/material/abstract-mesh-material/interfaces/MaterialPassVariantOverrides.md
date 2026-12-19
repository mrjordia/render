[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/abstract-mesh-material](../README.md) / MaterialPassVariantOverrides

# Interface: MaterialPassVariantOverrides

Defined in: [src/material/abstract-mesh-material.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L101)

绘制趟变体的覆盖项（`createPassVariant`）。
只包含"会影响管线状态 / 排序"的字段，贴图与几何共享。

## Properties

### blend?

> `optional` **blend?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:105](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L105)

是否参与混合（mask 趟通常关闭）

***

### colorWrite?

> `optional` **colorWrite?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L103)

***

### depthCompare?

> `optional` **depthCompare?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-mesh-material.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L111)

***

### depthWriteEnabled?

> `optional` **depthWriteEnabled?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-mesh-material.ts:110](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L110)

***

### renderOrder?

> `optional` **renderOrder?**: `number`

Defined in: [src/material/abstract-mesh-material.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L115)

绘制顺序（= 最终 sortOrder 的一部分）

***

### side?

> `optional` **side?**: [`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

Defined in: [src/material/abstract-mesh-material.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L102)

***

### stencilMode?

> `optional` **stencilMode?**: [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-mesh-material.ts:112](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L112)

***

### stencilReference?

> `optional` **stencilReference?**: `number`

Defined in: [src/material/abstract-mesh-material.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L113)

***

### vertexColorAlpha?

> `optional` **vertexColorAlpha?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L109)

是否把顶点色 alpha 乘进最终 alpha（默认继承模板材质）

***

### vertexColors?

> `optional` **vertexColors?**: `boolean`

Defined in: [src/material/abstract-mesh-material.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/abstract-mesh-material.ts#L107)

是否启用顶点色（默认继承模板材质）
