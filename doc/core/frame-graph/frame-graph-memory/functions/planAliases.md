[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-memory](../README.md) / planAliases

# Function: planAliases()

> **planAliases**(`result`): [`RGAliasPlan`](../interfaces/RGAliasPlan.md)

Defined in: [src/core/frame-graph/frame-graph-memory.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-memory.ts#L81)

规划瞬态资源别名。

## Parameters

### result

[`RGCompileResult`](../../frame-graph-types/interfaces/RGCompileResult.md)

帧图编译结果

## Returns

[`RGAliasPlan`](../interfaces/RGAliasPlan.md)

别名规划（逻辑 / 物理字节、槽位映射与排除原因）

## Remarks

规则：
1. 只有 `TRANSIENT` 且未被裁剪、且区间有效的资源参与；
2. 形状键（format / 尺寸 / 采样数）相同的资源才可共用；
3. 区间 `[firstWrite, lastUse]` 不重叠才可复用（`slotEnd < start`）；
4. 复用选择「最早结束的空闲槽位」，保证确定性。
