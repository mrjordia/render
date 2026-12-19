[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / MULTIVIEW\_RESOURCE\_MODE

# Enumeration: MULTIVIEW\_RESOURCE\_MODE

Defined in: [src/core/render/multiview-plan.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L43)

多视口资源共享策略（自动推导 / 强制共享 / 强制私有）。

## Enumeration Members

### AUTO

> **AUTO**: `"auto"`

Defined in: [src/core/render/multiview-plan.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L45)

按条件自动推导（当前行为）。

***

### PRIVATE

> **PRIVATE**: `"private"`

Defined in: [src/core/render/multiview-plan.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L49)

强制不共享。

***

### SHARED

> **SHARED**: `"shared"`

Defined in: [src/core/render/multiview-plan.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L47)

强制共享（条件不满足时仍回退，并记录原因）。
