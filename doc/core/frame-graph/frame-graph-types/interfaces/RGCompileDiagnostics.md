[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGCompileDiagnostics

# Interface: RGCompileDiagnostics

Defined in: [src/core/frame-graph/frame-graph-types.ts:149](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L149)

编译诊断。

## Properties

### culledPasses

> **culledPasses**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:155](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L155)

被裁剪的 Pass（禁用 + 不可达，按声明顺序）。

***

### culledResources

> **culledResources**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:161](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L161)

被裁剪的资源。

***

### disabledPasses

> **disabledPasses**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:157](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L157)

仅因 `enabled === false` 被裁剪的 Pass。

***

### executedPasses

> **executedPasses**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:153](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L153)

实际执行的 Pass 数。

***

### peakTransientBytes

> **peakTransientBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:165](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L165)

按生命周期区间计算的瞬态峰值字节（别名前的下界）。

***

### totalPasses

> **totalPasses**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:151](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L151)

声明的 Pass 总数（含被裁剪）。

***

### transientBytes

> **transientBytes**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:163](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L163)

全部瞬态资源字节合计（不做别名）。

***

### unreachablePasses

> **unreachablePasses**: `string`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:159](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L159)

仅因不可达（没有任何存活消费者）被裁剪的 Pass。

***

### writeConflicts

> **writeConflicts**: `object`[]

Defined in: [src/core/frame-graph/frame-graph-types.ts:167](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L167)

同资源多写入者的冲突记录。

#### passes

> **passes**: `string`[]

#### resource

> **resource**: `string`
