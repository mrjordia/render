[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / SCENE\_TARGET\_KIND

# Enumeration: SCENE\_TARGET\_KIND

Defined in: [src/core/render/multiview-plan.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L16)

场景颜色目标形态。

## Enumeration Members

### CANVAS

> **CANVAS**: `"canvas"`

Defined in: [src/core/render/multiview-plan.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L24)

直接写 Canvas。

***

### PRIVATE\_HDR

> **PRIVATE\_HDR**: `"private-hdr"`

Defined in: [src/core/render/multiview-plan.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L20)

视口私有 HDR 目标。

***

### SHARED\_HDR

> **SHARED\_HDR**: `"shared-hdr"`

Defined in: [src/core/render/multiview-plan.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L18)

Canvas 级共享 HDR 目标（Engine 拥有）。

***

### USER\_RENDER\_TARGET

> **USER\_RENDER\_TARGET**: `"user-render-target"`

Defined in: [src/core/render/multiview-plan.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L22)

用户 RenderTarget。
