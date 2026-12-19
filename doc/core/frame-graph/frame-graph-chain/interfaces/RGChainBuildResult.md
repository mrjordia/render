[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-chain](../README.md) / RGChainBuildResult

# Interface: RGChainBuildResult

Defined in: [src/core/frame-graph/frame-graph-chain.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L109)

后处理链构建结果。

## Properties

### effects

> **effects**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-chain.ts:117](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L117)

实际参与的效果名（按顺序）。

***

### finalResource

> **finalResource**: `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L115)

链的最终资源名（无效果时等于 `input`）。

***

### passes

> **passes**: ([`RGPassDesc`](../../frame-graph-types/interfaces/RGPassDesc.md) & `object`)[]

Defined in: [src/core/frame-graph/frame-graph-chain.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L113)

链内全部 Pass（前置 Pass + 各 effect Pass，按执行顺序）。

***

### resources

> **resources**: [`RGTextureDesc`](../../frame-graph-types/interfaces/RGTextureDesc.md)[]

Defined in: [src/core/frame-graph/frame-graph-chain.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L111)

链内声明的全部资源（外部 / 瞬态）。
