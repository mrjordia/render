[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / buildMultiviewPlanKey

# Function: buildMultiviewPlanKey()

> **buildMultiviewPlanKey**(`input`): `string`

Defined in: [src/core/render/multiview-plan.ts:366](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L366)

用途：避免每帧重算 `computeMultiviewPlan()` 与重复同步共享目标。
约定：**相同输入必然得到相同摘要**，但摘要相同不代表一定是同一批对象，
因此只在「调用方保证输入来源未变」时用于跳过重算。

覆盖的字段即全部决策输入：
视口（id/enabled/RT/outputTarget/后处理/7 个输出参数/RT 颜色空间）、
HDR 能力、Canvas 尺寸、资源策略、颜色作用域。

## Parameters

### input

[`MultiviewPlanInput`](../interfaces/MultiviewPlanInput.md)

## Returns

`string`
