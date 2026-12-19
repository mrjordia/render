[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/output-uniform](../README.md) / packOutputUniform

# Function: packOutputUniform()

> **packOutputUniform**(`config?`, `out?`, `extraFlags?`): `Float32Array`

Defined in: [src/color/output-uniform.ts:20](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/color/output-uniform.ts#L20)

打包输出变换 uniform（16B）。

- [0] exposureScale = exp2(exposureEV)
- [1] toneMapping ID（TONE_MAPPING_ID）
- [2] flags（bit0 = dither）
- [3] pad

## Parameters

### config?

[`ResolvedColorManagementConfig`](../../color-management/type-aliases/ResolvedColorManagementConfig.md) = `DEFAULT_COLOR_MANAGEMENT`

### out?

`Float32Array`\<`ArrayBufferLike`\>

### extraFlags?

`number` = `0`

## Returns

`Float32Array`
