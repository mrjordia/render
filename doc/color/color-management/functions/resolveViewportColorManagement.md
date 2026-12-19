[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [color/color-management](../README.md) / resolveViewportColorManagement

# Function: resolveViewportColorManagement()

> **resolveViewportColorManagement**(`engine`, `viewport?`): [`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/color/color-management.ts:173](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/color/color-management.ts#L173)

视口级解析：Engine 配置为基，视口覆盖优先。
省略 `viewport` 时完全继承 Engine 配置。

## Parameters

### engine

[`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)

### viewport?

`Partial`\<[`ColorManagementConfig`](../interfaces/ColorManagementConfig.md)\>

## Returns

[`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)
