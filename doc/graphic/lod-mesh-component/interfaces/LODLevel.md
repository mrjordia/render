[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [graphic/lod-mesh-component](../README.md) / LODLevel

# Interface: LODLevel

Defined in: [src/graphic/lod-mesh-component.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/lod-mesh-component.ts#L21)

一个 LOD 级别：当前级别下使用的几何体与材质。

## Remarks

单材质兼容用法：提供 `material`；多材质用法：提供 `materials`（与 `geometry.subMeshes.materialIndex` 对应）。
两者同时提供时以 `materials` 为准，并将 `material` 归一化为 `materials[0]`；
至少需要提供 `material` 或非空 `materials`。

## Properties

### geometry

> **geometry**: [`AbstractGeometry`](../../../geometry/abstract-geometry/classes/AbstractGeometry.md)

Defined in: [src/graphic/lod-mesh-component.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/lod-mesh-component.ts#L22)

***

### material?

> `optional` **material?**: [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/graphic/lod-mesh-component.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/lod-mesh-component.ts#L24)

单材质兼容字段；多材质时作为主材质（`materials[0]`）

***

### materials?

> `optional` **materials?**: readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/lod-mesh-component.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/lod-mesh-component.ts#L26)

多材质数组（顺序即材质槽位；省略时使用 `[material]`）

***

### maxDistance

> **maxDistance**: `number`

Defined in: [src/graphic/lod-mesh-component.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/lod-mesh-component.ts#L31)

距离上界（视图空间 Z 的**正值**，单位与世界坐标一致）。
必须严格递增；**最后一档必须为 `Infinity`**（否则超远距离无处可去）。
