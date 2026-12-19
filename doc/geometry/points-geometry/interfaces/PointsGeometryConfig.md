[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/points-geometry](../README.md) / PointsGeometryConfig

# Interface: PointsGeometryConfig

Defined in: [src/geometry/points-geometry.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/points-geometry.ts#L11)

点集几何体配置。

## Extends

- [`AbstractIndexedGeometryConfig`](../../abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md)

## Properties

### colors?

> `optional` **colors?**: `Float32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/points-geometry.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/points-geometry.ts#L13)

***

### colorsColorSpace?

> `optional` **colorsColorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/geometry/points-geometry.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/points-geometry.ts#L15)

实例颜色输入空间；默认 SRGB。

***

### deferWebGPUInit?

> `optional` **deferWebGPUInit?**: `boolean`

Defined in: [src/geometry/abstract-geometry.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L19)

是否延迟创建 GPU 顶点/索引缓冲。
批量资源导入时可先完成全部 CPU 数据准备，再统一调用 initWebGPUBuffers()。

#### Inherited from

[`AbstractIndexedGeometryConfig`](../../abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md).[`deferWebGPUInit`](../../abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md#deferwebgpuinit)

***

### name

> **name**: `string`

Defined in: [src/geometry/abstract-geometry.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L14)

#### Inherited from

[`AbstractIndexedGeometryConfig`](../../abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md).[`name`](../../abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md#name)

***

### positions

> **positions**: `Float32Array`

Defined in: [src/geometry/points-geometry.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/points-geometry.ts#L12)

***

### sizes?

> `optional` **sizes?**: `Float32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/points-geometry.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/points-geometry.ts#L16)

***

### subMeshes?

> `optional` **subMeshes?**: readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L27)

可选：子网格 / 材质分段（仅索引几何体有效）。

#### Remarks

在构造函数完成 `generateData()` 后按当前索引数量校验并应用；非索引几何体会忽略并告警。
字段与范围语义见 [GeometrySubMesh](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)。

#### Inherited from

[`AbstractIndexedGeometryConfig`](../../abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md).[`subMeshes`](../../abstract-indexed-geometry/interfaces/AbstractIndexedGeometryConfig.md#submeshes)

***

### uvs?

> `optional` **uvs?**: `Float32Array`\<`ArrayBufferLike`\>

Defined in: [src/geometry/points-geometry.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/points-geometry.ts#L17)
