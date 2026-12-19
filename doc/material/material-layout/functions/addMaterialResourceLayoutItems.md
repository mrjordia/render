[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-layout](../README.md) / addMaterialResourceLayoutItems

# Function: addMaterialResourceLayoutItems()

> **addMaterialResourceLayoutItems**(`builder`, `compiled`, `options?`): [`MaterialBindGroupLayoutBuilder`](../classes/MaterialBindGroupLayoutBuilder.md)

Defined in: [src/material/material-layout.ts:381](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L381)

将编译后的扩展 / 自定义资源 schema 追加到材质绑定布局构造器。

## Parameters

### builder

[`MaterialBindGroupLayoutBuilder`](../classes/MaterialBindGroupLayoutBuilder.md)

目标构造器（可先加入内置材质槽位，再追加扩展资源）

### compiled

[`CompiledMaterialResourceSchema`](../../material-schema/interfaces/CompiledMaterialResourceSchema.md)

编译后的资源 schema

### options?

[`MaterialResourceLayoutOptions`](../interfaces/MaterialResourceLayoutOptions.md) = `{}`

可见性与是否包含默认采样器控制

## Returns

[`MaterialBindGroupLayoutBuilder`](../classes/MaterialBindGroupLayoutBuilder.md)

传入的构造器（便于链式调用）
