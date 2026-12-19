[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGPassDesc

# Interface: RGPassDesc

Defined in: [src/core/frame-graph/frame-graph-types.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L49)

Pass 声明（编译期）。

## Properties

### after?

> `optional` **after?**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L57)

显式顺序依赖（无资源依赖时使用）。

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/core/frame-graph/frame-graph-types.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L62)

裁剪钩子：`false` 表示整体跳过（effect 关闭等）。
省略视为启用。

***

### name

> **name**: `string`

Defined in: [src/core/frame-graph/frame-graph-types.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L51)

Pass 唯一名（`after` 也用它引用）。

***

### reads?

> `optional` **reads?**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L53)

读取的资源键。

***

### writes?

> `optional` **writes?**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L55)

写入的资源键。
