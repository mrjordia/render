[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-layout](../README.md) / buildMaterialResourceBindGroupLayout

# Function: buildMaterialResourceBindGroupLayout()

> **buildMaterialResourceBindGroupLayout**(`compiled`, `options?`): [`MaterialBindGroupLayout`](../classes/MaterialBindGroupLayout.md)

Defined in: [src/material/material-layout.ts:419](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L419)

编译扩展 / 自定义资源 schema 对应的独立绑定布局（不包含内置材质槽位 0..7）。

## Parameters

### compiled

[`CompiledMaterialResourceSchema`](../../material-schema/interfaces/CompiledMaterialResourceSchema.md)

### options?

[`MaterialResourceLayoutOptions`](../interfaces/MaterialResourceLayoutOptions.md) = `{}`

## Returns

[`MaterialBindGroupLayout`](../classes/MaterialBindGroupLayout.md)

## Remarks

仅当 `includeDefaultSampler` 为 true 时声明 binding 1 默认采样器；
内置材质已存在 binding 1，扩展场景追加时请使用 [addMaterialResourceLayoutItems](addMaterialResourceLayoutItems.md)。
