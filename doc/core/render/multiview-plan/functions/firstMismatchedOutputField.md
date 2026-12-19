[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / firstMismatchedOutputField

# Function: firstMismatchedOutputField()

> **firstMismatchedOutputField**(`a`, `b`): `"mode"` \| `"workingColorSpace"` \| `"outputColorSpace"` \| `"hdrFormat"` \| `"toneMapping"` \| `"exposure"` \| `"dither"` \| `null`

Defined in: [src/core/render/multiview-plan.ts:346](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/multiview-plan.ts#L346)

首个不一致的输出参数；全部一致时返回 `null`。

## Parameters

### a

[`ResolvedColorManagementConfig`](../../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

### b

[`ResolvedColorManagementConfig`](../../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

## Returns

`"mode"` \| `"workingColorSpace"` \| `"outputColorSpace"` \| `"hdrFormat"` \| `"toneMapping"` \| `"exposure"` \| `"dither"` \| `null`
