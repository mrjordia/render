[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-executor](../README.md) / RGTransientTexture

# Interface: RGTransientTexture

Defined in: [src/core/frame-graph/frame-graph-executor.ts:138](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L138)

每个槽位对应的物理纹理提供者。

## Properties

### slot

> `readonly` **slot**: [`RGAliasSlot`](../../frame-graph-memory/interfaces/RGAliasSlot.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:139](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L139)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:142](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L142)

#### Returns

`void`

***

### view()

> **view**(): `GPUTextureView`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L141)

纹理视图（作为渲染附件写入 / 作为纹理读取）。

#### Returns

`GPUTextureView`
