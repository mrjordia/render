[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-executor](../README.md) / createRenderTargetTransients

# Function: createRenderTargetTransients()

> **createRenderTargetTransients**(`renderer`, `plan`): [`RGTransientResources`](../classes/RGTransientResources.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:207](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L207)

用 [RenderTarget](../../../render-target/classes/RenderTarget.md) 创建瞬态物理纹理（单采样、无深度）。

## Parameters

### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

渲染器（用于创建离屏 RenderTarget）

### plan

[`RGAliasPlan`](../../frame-graph-memory/interfaces/RGAliasPlan.md)

别名规划

## Returns

[`RGTransientResources`](../classes/RGTransientResources.md)

瞬态资源集合
