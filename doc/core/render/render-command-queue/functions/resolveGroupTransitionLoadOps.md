[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command-queue](../README.md) / resolveGroupTransitionLoadOps

# Function: resolveGroupTransitionLoadOps()

> **resolveGroupTransitionLoadOps**(`preserveDepth`, `preserveStencil`): [`GroupTransitionLoadOps`](../interfaces/GroupTransitionLoadOps.md)

Defined in: [src/core/render/render-command-queue.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command-queue.ts#L59)

渲染组切换（开启新 RenderPass）时的附件加载策略（pass 屏障）。

- 默认：清深度 + 清模板（各渲染组互相独立）；
- `preserveDepth`：保留深度（叠加覆盖层时维持遮挡关系）；
- `preserveStencil`：保留模板（模板遮罩跨组复用）。

颜色附件始终 `LOAD`/`STORE`（不清屏）；模板始终 `STORE`，保证后续 pass 可以 `LOAD`。
纯函数暴露给单测，避免构造模拟 GPU 设备。

## Parameters

### preserveDepth

`boolean`

### preserveStencil

`boolean`

## Returns

[`GroupTransitionLoadOps`](../interfaces/GroupTransitionLoadOps.md)
