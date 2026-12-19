[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/color-management](../README.md) / resolveViewportColorManagement

# Function: resolveViewportColorManagement()

> **resolveViewportColorManagement**(`engine`, `viewport?`): [`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/color/color-management.ts:173](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/color/color-management.ts#L173)

视口级解析：Engine 配置为基，视口覆盖优先。
省略 `viewport` 时完全继承 Engine 配置。

## Parameters

### engine

[`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)

### viewport?

`Partial`\<[`ColorManagementConfig`](../interfaces/ColorManagementConfig.md)\>

## Returns

[`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)
