[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/shadow-task-collector](../README.md) / ShadowCasterItem

# Interface: ShadowCasterItem

Defined in: [src/core/render/shadow-task-collector.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L18)

阴影投射项（一个投射体及其几何 / 变换）。

## Remarks

**多材质子网格**：可选 `firstIndex?`、`baseVertex?` 与子网格 `indexCount` 描述索引绘制范围
（缺省为 0 / 完整几何体）。同一组件的多个子网格共享同一 `dynamicOffset`（矩阵相同）。
无 `subMeshes` 或全部子网格为标准阴影时保留完整单次绘制；存在自定义阴影材质时按子网格拆分。

## Properties

### baseVertex?

> `optional` **baseVertex?**: `number`

Defined in: [src/core/render/shadow-task-collector.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L27)

子网格 `drawIndexed` 的 `baseVertex`（缺省 0）

***

### dynamicOffset

> **dynamicOffset**: `number`

Defined in: [src/core/render/shadow-task-collector.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L23)

***

### firstIndex?

> `optional` **firstIndex?**: `number`

Defined in: [src/core/render/shadow-task-collector.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L25)

子网格索引起始下标（元素下标，缺省 0）

***

### indexBuffer

> **indexBuffer**: `GPUBuffer`

Defined in: [src/core/render/shadow-task-collector.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L20)

***

### indexCount

> **indexCount**: `number`

Defined in: [src/core/render/shadow-task-collector.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L22)

***

### indexFormat

> **indexFormat**: `GPUIndexFormat`

Defined in: [src/core/render/shadow-task-collector.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L21)

***

### instanceCount?

> `optional` **instanceCount?**: `number`

Defined in: [src/core/render/shadow-task-collector.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L35)

实例数量；普通网格与蒙皮网格为 1

***

### pipeline?

> `optional` **pipeline?**: `GPURenderPipeline`

Defined in: [src/core/render/shadow-task-collector.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L29)

蒙皮网格专用管线；为空时使用 ShadowTask.pipeline

***

### skeletonBindGroup?

> `optional` **skeletonBindGroup?**: `GPUBindGroup`

Defined in: [src/core/render/shadow-task-collector.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L31)

蒙皮网格骨骼 BindGroup（group 1）

***

### vertexBuffer

> **vertexBuffer**: `GPUBuffer`

Defined in: [src/core/render/shadow-task-collector.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L19)

***

### vertexBuffers?

> `optional` **vertexBuffers?**: `GPUBuffer`[]

Defined in: [src/core/render/shadow-task-collector.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/shadow-task-collector.ts#L33)

蒙皮网格完整顶点缓冲（position/uv/normal/tangent/joints/weights）
