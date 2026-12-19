[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-chain](../README.md) / buildPostChain

# Function: buildPostChain()

> **buildPostChain**(`options`): [`RGChainBuildResult`](../interfaces/RGChainBuildResult.md)

Defined in: [src/core/frame-graph/frame-graph-chain.ts:133](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L133)

构建后处理链（纯声明构建：只产出资源 / Pass 声明，不创建 GPU 资源、不录制命令）。

## Parameters

### options

[`RGChainBuildOptions`](../interfaces/RGChainBuildOptions.md)

构建选项（输入、尺寸、effect 列表、外部 / 前置资源等）

## Returns

[`RGChainBuildResult`](../interfaces/RGChainBuildResult.md)

资源与 Pass 声明、最终资源名与实际参与的效果列表

## Remarks

规则：
1. `enabled === false` 的 effect 完全跳过（不占资源、不占 Pass）；
2. 每个 effect 的输出作为下一个 effect 的输入；
3. 未声明则视为直通（输出 = 输入），便于渐进接入；
4. 资源名带 `<prefix>.<effectIndex>.<name>` 前缀，保证链内唯一。
