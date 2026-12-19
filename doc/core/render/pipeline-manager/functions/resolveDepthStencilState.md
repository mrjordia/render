[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/pipeline-manager](../README.md) / resolveDepthStencilState

# Function: resolveDepthStencilState()

> **resolveDepthStencilState**(`material`, `depthOpts`): `GPUDepthStencilState`

Defined in: [src/core/render/pipeline-manager.ts:52](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/pipeline-manager.ts#L52)

深度/模板状态：把材质级覆盖与视口默认值合成为管线 `depthStencil` 状态。

- `depthWriteEnabled` / `depthCompare`：材质覆盖优先，否则沿用视口；
- 模板：由 `material.stencilMode` 解析（语义化，变体数量有界）；
- 模板参考值是动态状态（`RenderPassEncoder.setStencilReference`），不在管线里。

## Parameters

### material

[`AbstractMaterial`](../../../../material/abstract-material/classes/AbstractMaterial.md)

### depthOpts

[`ViewportDepthOptions`](../../../viewport/interfaces/ViewportDepthOptions.md)

## Returns

`GPUDepthStencilState`
