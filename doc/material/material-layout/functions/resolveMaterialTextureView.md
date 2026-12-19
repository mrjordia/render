[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-layout](../README.md) / resolveMaterialTextureView

# Function: resolveMaterialTextureView()

> **resolveMaterialTextureView**(`decl`): `GPUTextureView`

Defined in: [src/material/material-layout.ts:454](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L454)

解析贴图槽位对应的 GPU 纹理视图；贴图缺失时回退默认空纹理。

## Parameters

### decl

`Pick`\<[`MaterialTextureDecl`](../../material-schema/interfaces/MaterialTextureDecl.md), `"kind"` \| `"texture"`\>

贴图声明（仅读取 `kind` / `texture`）

## Returns

`GPUTextureView`

可直接放入 `GPUBindGroupEntry` 的纹理视图
