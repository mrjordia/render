[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/color-management](../README.md) / resolveColorManagement

# Function: resolveColorManagement()

> **resolveColorManagement**(`base?`, `override?`): [`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/color/color-management.ts:121](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/color/color-management.ts#L121)

解析颜色管理配置。

- `base` 可以是默认值、Engine 配置或另一个已解析配置；
- `override` 优先；
- 显式 `undefined` 视为未覆盖；
- 非法值回退默认值，不抛异常。

## Parameters

### base?

`Partial`\<[`ColorManagementConfig`](../interfaces/ColorManagementConfig.md)\> = `DEFAULT_COLOR_MANAGEMENT`

### override?

`Partial`\<[`ColorManagementConfig`](../interfaces/ColorManagementConfig.md)\>

## Returns

[`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)
