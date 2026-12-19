[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/material-schema](../README.md) / compileMaterialResourceSchema

# Function: compileMaterialResourceSchema()

> **compileMaterialResourceSchema**(`schema?`): [`CompiledMaterialResourceSchema`](../interfaces/CompiledMaterialResourceSchema.md)

Defined in: [src/material/material-schema.ts:683](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/material/material-schema.ts#L683)

编译材质扩展 / 自定义材质的资源 schema（uniform 布局 + 贴图 / 采样器槽位）。

## Parameters

### schema?

[`MaterialResourceSchema`](../interfaces/MaterialResourceSchema.md) = `{}`

## Returns

[`CompiledMaterialResourceSchema`](../interfaces/CompiledMaterialResourceSchema.md)

## Remarks

- uniform 布局按 WGSL uniform 地址空间规则计算；
- 贴图按声明顺序占据 group 3 binding 9..12；声明自定义采样器的贴图占据对应位
  binding 13..16，否则使用默认共享采样器 binding 1；
- 贴图颜色空间 / 采样器类型进入返回的 `signature`，可用于 featureKey；
- 贴图对象本身只作为资源引用保存，不拥有其生命周期。
