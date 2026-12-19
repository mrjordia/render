[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-extension](../README.md) / sanitizeMaterialExtensionName

# Function: sanitizeMaterialExtensionName()

> **sanitizeMaterialExtensionName**(`name`): `string`

Defined in: [src/material/material-extension.ts:125](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L125)

扩展名称归一化为合法 WGSL 标识符片段：非标识符字符替换为 `_`，数字开头补 `_`。

## Parameters

### name

`string`

## Returns

`string`
