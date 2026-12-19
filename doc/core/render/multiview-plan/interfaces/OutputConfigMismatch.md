[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / OutputConfigMismatch

# Interface: OutputConfigMismatch

Defined in: [src/core/render/multiview-plan.ts:243](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L243)

输出参数不一致的结构化明细（契约 C6）。

## Properties

### actual

> **actual**: `string` \| `number` \| `boolean`

Defined in: [src/core/render/multiview-plan.ts:249](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L249)

该视口的实际值。

***

### expected

> **expected**: `string` \| `number` \| `boolean`

Defined in: [src/core/render/multiview-plan.ts:247](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L247)

参考视口（组内首个）的值。

***

### field

> **field**: `"mode"` \| `"workingColorSpace"` \| `"outputColorSpace"` \| `"hdrFormat"` \| `"toneMapping"` \| `"exposure"` \| `"dither"`

Defined in: [src/core/render/multiview-plan.ts:245](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L245)

***

### viewId

> **viewId**: `string`

Defined in: [src/core/render/multiview-plan.ts:244](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L244)
