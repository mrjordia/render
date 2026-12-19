[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGCompileResult

# Interface: RGCompileResult

Defined in: [src/core/frame-graph/frame-graph-types.ts:174](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L174)

编译结果。

## Properties

### diagnostics

> **diagnostics**: [`RGCompileDiagnostics`](RGCompileDiagnostics.md)

Defined in: [src/core/frame-graph/frame-graph-types.ts:180](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L180)

编译诊断。

***

### passes

> **passes**: [`RGPassPlan`](RGPassPlan.md)[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:176](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L176)

排序 / 裁剪后的 Pass 计划。

***

### resources

> **resources**: [`RGResourceInfo`](RGResourceInfo.md)[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:178](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L178)

全部资源在编译后的信息。
