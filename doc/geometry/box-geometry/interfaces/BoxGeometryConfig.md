[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/box-geometry](../README.md) / BoxGeometryConfig

# Interface: BoxGeometryConfig

Defined in: [src/geometry/box-geometry.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/box-geometry.ts#L30)

立方体几何体配置。

## Extends

- [`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md)

## Properties

### colors?

> `optional` **colors?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`Float32Array`\<`ArrayBufferLike`\>\>

Defined in: [src/geometry/abstract-mesh-geometry.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-mesh-geometry.ts#L19)

每顶点颜色（可选，长度必须为 顶点数 × 4，RGBA 线性空间）。
仅作为初始数据来源；glTF 构建器会在 `generateMeshData()` 中直接写入 `_colors`，
此时构造函数传入的值不生效（数据优先）。

#### Inherited from

[`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`colors`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#colors)

***

### deferWebGPUInit?

> `optional` **deferWebGPUInit?**: `boolean`

Defined in: [src/geometry/abstract-geometry.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L19)

是否延迟创建 GPU 顶点/索引缓冲。
批量资源导入时可先完成全部 CPU 数据准备，再统一调用 initWebGPUBuffers()。

#### Inherited from

[`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`deferWebGPUInit`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#deferwebgpuinit)

***

### depth

> **depth**: `number`

Defined in: [src/geometry/box-geometry.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/box-geometry.ts#L33)

***

### depthSegments

> **depthSegments**: `number`

Defined in: [src/geometry/box-geometry.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/box-geometry.ts#L36)

***

### generateTangents

> **generateTangents**: `boolean`

Defined in: [src/geometry/abstract-mesh-geometry.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-mesh-geometry.ts#L13)

#### Inherited from

[`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`generateTangents`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#generatetangents)

***

### height

> **height**: `number`

Defined in: [src/geometry/box-geometry.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/box-geometry.ts#L32)

***

### heightSegments

> **heightSegments**: `number`

Defined in: [src/geometry/box-geometry.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/box-geometry.ts#L35)

***

### name

> **name**: `string`

Defined in: [src/geometry/abstract-geometry.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L14)

#### Inherited from

[`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`name`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#name)

***

### subMeshes?

> `optional` **subMeshes?**: readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L27)

可选：子网格 / 材质分段（仅索引几何体有效）。

#### Remarks

在构造函数完成 `generateData()` 后按当前索引数量校验并应用；非索引几何体会忽略并告警。
字段与范围语义见 [GeometrySubMesh](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)。

#### Inherited from

[`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`subMeshes`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#submeshes)

***

### width

> **width**: `number`

Defined in: [src/geometry/box-geometry.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/box-geometry.ts#L31)

***

### widthSegments

> **widthSegments**: `number`

Defined in: [src/geometry/box-geometry.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/box-geometry.ts#L34)
