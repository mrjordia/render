[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/stencil-state](../README.md) / toGPUStencilFace

# Function: toGPUStencilFace()

> **toGPUStencilFace**(`state`): `GPUStencilFaceState`

Defined in: [src/core/render/stencil-state.ts:98](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/stencil-state.ts#L98)

转到 WebGPU face 状态。
本库枚举值刻意与 `GPUCompareFunction` / `GPUStencilOperation` 的字符串一致，
这里集中做一次类型收窄，避免调用点散落 `as`。

## Parameters

### state

[`StencilFaceState`](../interfaces/StencilFaceState.md)

## Returns

`GPUStencilFaceState`
