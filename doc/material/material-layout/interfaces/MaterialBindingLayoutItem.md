[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/material-layout](../README.md) / MaterialBindingLayoutItem

# Interface: MaterialBindingLayoutItem

Defined in: src/material/material-layout.ts:24

材质绑定布局项（显式 binding 编号）。

## Properties

### binding

> `readonly` **binding**: `number`

Defined in: src/material/material-layout.ts:26

group 3 内的 binding 编号（须符合冻结槽位契约）

***

### kind

> `readonly` **kind**: [`MATERIAL_BIND_RESOURCE_KIND`](../../../constant/enumerations/MATERIAL_BIND_RESOURCE_KIND.md)

Defined in: src/material/material-layout.ts:28

资源类型

***

### samplerType?

> `readonly` `optional` **samplerType?**: `GPUSamplerBindingType`

Defined in: src/material/material-layout.ts:36

采样器类型（仅采样器类型有效；省略时与旧内置材质一致使用默认 `{}`）

***

### sampleType?

> `readonly` `optional` **sampleType?**: `GPUTextureSampleType`

Defined in: src/material/material-layout.ts:34

贴图采样类型（仅贴图类型有效；省略时布局不显式声明）

***

### viewDimension?

> `readonly` `optional` **viewDimension?**: [`VIEW_DIMENSION`](../../../constant/enumerations/VIEW_DIMENSION.md)

Defined in: src/material/material-layout.ts:32

贴图纹理视图维度（仅贴图类型有效；2D 默认 `TWO_D`，cube 默认 `CUBE`）

***

### visibility

> `readonly` **visibility**: `number`

Defined in: src/material/material-layout.ts:30

可见阶段
