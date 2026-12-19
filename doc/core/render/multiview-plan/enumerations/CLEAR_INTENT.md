[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / CLEAR\_INTENT

# Enumeration: CLEAR\_INTENT

Defined in: [src/core/render/multiview-plan.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L83)

颜色清屏意图（最终 `loadOp` 仍由 `ClearPass` 解析）。

## Enumeration Members

### GROUP\_FIRST

> **GROUP\_FIRST**: `"group-first"`

Defined in: [src/core/render/multiview-plan.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L85)

组内第一个参与者负责清屏。

***

### GROUP\_LOAD

> **GROUP\_LOAD**: `"group-load"`

Defined in: [src/core/render/multiview-plan.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L87)

组内后续参与者必须加载。

***

### SELF

> **SELF**: `"self"`

Defined in: [src/core/render/multiview-plan.ts:89](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L89)

自己负责（私有 HDR / 用户 RT）。
