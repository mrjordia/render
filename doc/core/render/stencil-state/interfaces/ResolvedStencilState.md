[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/stencil-state](../README.md) / ResolvedStencilState

# Interface: ResolvedStencilState

Defined in: [src/core/render/stencil-state.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/stencil-state.ts#L30)

已解析的完整模板状态（用于管线特征与编码阶段）。

## Properties

### back

> **back**: [`StencilFaceState`](StencilFaceState.md)

Defined in: [src/core/render/stencil-state.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/stencil-state.ts#L32)

***

### front

> **front**: [`StencilFaceState`](StencilFaceState.md)

Defined in: [src/core/render/stencil-state.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/stencil-state.ts#L31)

***

### readMask

> **readMask**: `number`

Defined in: [src/core/render/stencil-state.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/stencil-state.ts#L33)

***

### reference

> **reference**: `number`

Defined in: [src/core/render/stencil-state.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/stencil-state.ts#L36)

动态参考值（写入 RenderPass，而不是管线）

***

### writeMask

> **writeMask**: `number`

Defined in: [src/core/render/stencil-state.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/stencil-state.ts#L34)
