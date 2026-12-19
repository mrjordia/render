[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-config](../README.md) / serializeMultiviewConfig

# Function: serializeMultiviewConfig()

> **serializeMultiviewConfig**(`config`): [`MultiviewConfig`](../interfaces/MultiviewConfig.md)

Defined in: [src/core/render/multiview-config.ts:170](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-config.ts#L170)

序列化为纯数据配置（只含已知字段，可写入 JSON / 配置存储）。

## Parameters

### config

[`ResolvedMultiviewConfig`](../type-aliases/ResolvedMultiviewConfig.md)

已解析的配置

## Returns

[`MultiviewConfig`](../interfaces/MultiviewConfig.md)

纯数据配置副本

## Remarks

反向用 `resolveMultiviewConfig()` 还原（接受 `Partial<MultiviewConfig>`），
因此 `resolveMultiviewConfig(serializeMultiviewConfig(cfg))` 与 `cfg` 等价。
