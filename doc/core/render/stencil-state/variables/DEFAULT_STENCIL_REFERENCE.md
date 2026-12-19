[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/stencil-state](../README.md) / DEFAULT\_STENCIL\_REFERENCE

# Variable: DEFAULT\_STENCIL\_REFERENCE

> `const` **DEFAULT\_STENCIL\_REFERENCE**: `1` = `1`

Defined in: [src/core/render/stencil-state.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/stencil-state.ts#L13)

模板状态解析（S0 基础设施）。

分工：
 - `compare / failOp / depthFailOp / passOp / readMask / writeMask` 属于**管线状态**（本文件）；
 - `reference` 属于**动态状态**（`RenderPassEncoder.setStencilReference`），
   因此更换参考值不会产生管线变体。

默认参考值统一为 DEFAULT\_STENCIL\_REFERENCE，材质可用 `stencilReference` 覆盖。
