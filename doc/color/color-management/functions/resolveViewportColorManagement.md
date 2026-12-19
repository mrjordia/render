[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/color-management](../README.md) / resolveViewportColorManagement

# Function: resolveViewportColorManagement()

> **resolveViewportColorManagement**(`engine`, `viewport?`): [`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/color/color-management.ts:173](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/color-management.ts#L173)

视口级解析：Engine 配置为基，视口覆盖优先。
省略 `viewport` 时完全继承 Engine 配置。

## Parameters

### engine

[`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)

### viewport?

`Partial`\<[`ColorManagementConfig`](../interfaces/ColorManagementConfig.md)\>

## Returns

[`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)
