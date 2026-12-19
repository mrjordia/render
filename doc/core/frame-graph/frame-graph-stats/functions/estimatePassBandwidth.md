[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-stats](../README.md) / estimatePassBandwidth

# Function: estimatePassBandwidth()

> **estimatePassBandwidth**(`pass`, `resources`): `number`

Defined in: [src/core/frame-graph/frame-graph-stats.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-stats.ts#L94)

估算单 Pass 的带宽（字节/帧）。

## Parameters

### pass

`Pick`\<[`RGPassPlan`](../../frame-graph-types/interfaces/RGPassPlan.md), `"reads"` \| `"writes"`\>

目标 Pass（取其 reads / writes）

### resources

`Map`\<`string`, [`RGResourceInfo`](../../frame-graph-types/interfaces/RGResourceInfo.md)\>

资源信息表（按名索引）

## Returns

`number`

估算带宽（字节/帧）

## Remarks

口径：**读 + 写** 各自按资源全尺寸计一次（不含混合 / 压缩，也不扣除缓存命中），
用途是横向比较各 Pass 的相对开销，而不是精确带宽测量。
