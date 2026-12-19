[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/stencil-state](../README.md) / resolveStencilState

# Function: resolveStencilState()

> **resolveStencilState**(`mode`): [`ResolvedStencilState`](../interfaces/ResolvedStencilState.md)

Defined in: [src/core/render/stencil-state.ts:51](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/stencil-state.ts#L51)

把语义化模式解析为完整的模板状态。
正面/背面默认一致（双面材质封口时由后续 capping 组件按需拆分）。

## Parameters

### mode

[`STENCIL_PASS_MODE`](../../../../constant/enumerations/STENCIL_PASS_MODE.md)

## Returns

[`ResolvedStencilState`](../interfaces/ResolvedStencilState.md)
