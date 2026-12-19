[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command](../README.md) / ShadowDrawCommand

# Interface: ShadowDrawCommand

Defined in: [src/core/render/render-command.ts:221](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L221)

阴影绘制命令（阴影 Pass 使用，绑定阴影管线与骨骼调色板）。

## Remarks

**多材质子网格**：可选 `firstIndex?`、`baseVertex?` 传给阴影 `drawIndexed`（缺省 0 保持旧行为）；
`indexCount` 表示实际绘制范围索引数量。全部子网格使用标准阴影时仍只提交一次完整范围绘制；
存在自定义阴影材质时按子网格拆分。

## Properties

### baseVertex?

> `optional` **baseVertex?**: `number`

Defined in: [src/core/render/render-command.ts:233](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L233)

子网格 `drawIndexed` 的 `baseVertex`（缺省 0）

***

### bindGroup

> **bindGroup**: `GPUBindGroup`

Defined in: [src/core/render/render-command.ts:224](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L224)

***

### dynamicOffset

> **dynamicOffset**: `number`

Defined in: [src/core/render/render-command.ts:225](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L225)

***

### firstIndex?

> `optional` **firstIndex?**: `number`

Defined in: [src/core/render/render-command.ts:231](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L231)

子网格索引起始下标（元素下标，缺省 0）

***

### indexBuffer

> **indexBuffer**: `GPUBuffer`

Defined in: [src/core/render/render-command.ts:227](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L227)

***

### indexCount

> **indexCount**: `number`

Defined in: [src/core/render/render-command.ts:229](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L229)

***

### indexFormat

> **indexFormat**: `GPUIndexFormat`

Defined in: [src/core/render/render-command.ts:228](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L228)

***

### instanceCount?

> `optional` **instanceCount?**: `number`

Defined in: [src/core/render/render-command.ts:237](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L237)

实例数量；未设置时按 1 处理

***

### pipeline

> **pipeline**: `GPURenderPipeline`

Defined in: [src/core/render/render-command.ts:223](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L223)

***

### skeletonBindGroup?

> `optional` **skeletonBindGroup?**: `GPUBindGroup`

Defined in: [src/core/render/render-command.ts:234](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L234)

***

### type

> **type**: [`SHADOW_DRAW`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#shadow_draw)

Defined in: [src/core/render/render-command.ts:222](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L222)

***

### vertexBuffer

> **vertexBuffer**: `GPUBuffer`

Defined in: [src/core/render/render-command.ts:226](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L226)

***

### vertexBuffers?

> `optional` **vertexBuffers?**: `GPUBuffer`[]

Defined in: [src/core/render/render-command.ts:235](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L235)
