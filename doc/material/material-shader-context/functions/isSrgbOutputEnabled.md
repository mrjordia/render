[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-shader-context](../README.md) / isSrgbOutputEnabled

# Function: isSrgbOutputEnabled()

> **isSrgbOutputEnabled**(`context?`): `boolean`

Defined in: [src/material/material-shader-context.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shader-context.ts#L55)

判断当前上下文是否需要由材质做最终 sRGB 编码（LDR 且直接输出到 Canvas）。

## Parameters

### context?

[`MaterialShaderContext`](../interfaces/MaterialShaderContext.md)

材质着色器上下文（可选）

## Returns

`boolean`

需要材质编码返回 `true`
