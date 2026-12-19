[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/multiview-config](../README.md) / isPartialShareRequested

# Function: isPartialShareRequested()

> **isPartialShareRequested**(`config`): `boolean`

Defined in: [src/core/render/multiview-config.ts:156](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/multiview-config.ts#L156)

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
