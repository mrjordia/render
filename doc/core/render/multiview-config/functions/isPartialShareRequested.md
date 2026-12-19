[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-config](../README.md) / isPartialShareRequested

# Function: isPartialShareRequested()

> **isPartialShareRequested**(`config`): `boolean`

Defined in: [src/core/render/multiview-config.ts:156](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-config.ts#L156)

是否请求了「颜色 / 深度分离」的部分共享。

## Parameters

### config

[`ResolvedMultiviewConfig`](../type-aliases/ResolvedMultiviewConfig.md)

已解析的配置

## Returns

`boolean`

请求了部分共享返回 `true`

## Remarks

首期不支持 → 计划器会给出 `PARTIAL_SHARE_UNSUPPORTED` 并回退全私有。
