[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / firstMismatchedOutputField

# Function: firstMismatchedOutputField()

> **firstMismatchedOutputField**(`a`, `b`): `"mode"` \| `"workingColorSpace"` \| `"outputColorSpace"` \| `"hdrFormat"` \| `"toneMapping"` \| `"exposure"` \| `"dither"` \| `null`

Defined in: [src/core/render/multiview-plan.ts:346](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L346)

首个不一致的输出参数；全部一致时返回 `null`。

## Parameters

### a

[`ResolvedColorManagementConfig`](../../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

### b

[`ResolvedColorManagementConfig`](../../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

## Returns

`"mode"` \| `"workingColorSpace"` \| `"outputColorSpace"` \| `"hdrFormat"` \| `"toneMapping"` \| `"exposure"` \| `"dither"` \| `null`
