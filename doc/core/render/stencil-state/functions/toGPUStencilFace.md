[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/stencil-state](../README.md) / toGPUStencilFace

# Function: toGPUStencilFace()

> **toGPUStencilFace**(`state`): `GPUStencilFaceState`

Defined in: [src/core/render/stencil-state.ts:98](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/stencil-state.ts#L98)

转到 WebGPU face 状态。
本库枚举值刻意与 `GPUCompareFunction` / `GPUStencilOperation` 的字符串一致，
这里集中做一次类型收窄，避免调用点散落 `as`。

## Parameters

### state

[`StencilFaceState`](../interfaces/StencilFaceState.md)

## Returns

`GPUStencilFaceState`
