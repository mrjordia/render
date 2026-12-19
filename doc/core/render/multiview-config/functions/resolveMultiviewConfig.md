[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/multiview-config](../README.md) / resolveMultiviewConfig

# Function: resolveMultiviewConfig()

> **resolveMultiviewConfig**(`base?`): [`ResolvedMultiviewConfig`](../type-aliases/ResolvedMultiviewConfig.md)

Defined in: [src/core/render/multiview-config.ts:118](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/multiview-config.ts#L118)

解析多视口策略配置。

## Parameters

### base?

`Partial`\<[`MultiviewConfig`](../interfaces/MultiviewConfig.md)\>

部分配置覆盖（可含 `undefined`）

## Returns

[`ResolvedMultiviewConfig`](../type-aliases/ResolvedMultiviewConfig.md)

冻结的完整配置

## Remarks

- 非法值回退默认值，不抛异常；
- `undefined` 视为未覆盖，保证设备恢复等场景能继承上游配置。
