[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/abstract-geometry](../README.md) / AbstractGeometryConfig

# Interface: AbstractGeometryConfig

Defined in: [src/geometry/abstract-geometry.ts:13](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L13)

几何体基础配置。

## Extended by

- [`AbstractIndexedGeometryConfig`](../../abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md)
- [`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md)
- [`BaseLineGeometryConfig`](../../base-line-geometry/interfaces/BaseLineGeometryConfig.md)
- [`BasePointGeometryConfig`](../../base-points-geometry/interfaces/BasePointGeometryConfig.md)

## Properties

### deferWebGPUInit?

> `optional` **deferWebGPUInit?**: `boolean`

Defined in: [src/geometry/abstract-geometry.ts:19](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L19)

是否延迟创建 GPU 顶点/索引缓冲。
批量资源导入时可先完成全部 CPU 数据准备，再统一调用 initWebGPUBuffers()。

***

### name

> **name**: `string`

Defined in: [src/geometry/abstract-geometry.ts:14](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L14)

***

### subMeshes?

> `optional` **subMeshes?**: readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/abstract-geometry.ts#L27)

可选：子网格 / 材质分段（仅索引几何体有效）。

#### Remarks

在构造函数完成 `generateData()` 后按当前索引数量校验并应用；非索引几何体会忽略并告警。
字段与范围语义见 [GeometrySubMesh](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)。
