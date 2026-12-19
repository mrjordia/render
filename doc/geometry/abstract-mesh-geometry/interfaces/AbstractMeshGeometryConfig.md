[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/abstract-mesh-geometry](../README.md) / AbstractMeshGeometryConfig

# Interface: AbstractMeshGeometryConfig

Defined in: [src/geometry/abstract-mesh-geometry.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-mesh-geometry.ts#L12)

网格几何体配置（含法线 / UV / 可选切线等网格属性）。

## Extends

- [`AbstractGeometryConfig`](../../abstract-geometry/interfaces/AbstractGeometryConfig.md)

## Extended by

- [`BoxGeometryConfig`](../../box-geometry/interfaces/BoxGeometryConfig.md)
- [`CapsuleGeometryConfig`](../../capsule-geometry/interfaces/CapsuleGeometryConfig.md)
- [`CircleGeometryConfig`](../../circle-geometry/interfaces/CircleGeometryConfig.md)
- [`ConeGeometryConfig`](../../cone-geometry/interfaces/ConeGeometryConfig.md)
- [`CylinderGeometryConfig`](../../cylinder-geometry/interfaces/CylinderGeometryConfig.md)
- [`PlaneGeometryConfig`](../../plane-geometry/interfaces/PlaneGeometryConfig.md)
- [`SphereGeometryConfig`](../../sphere-geometry/interfaces/SphereGeometryConfig.md)
- [`TorusGeometryConfig`](../../torus-geometry/interfaces/TorusGeometryConfig.md)
- [`GltfMeshGeometryConfig`](../../../asset/formats/gltf/gltf-geometry/interfaces/GltfMeshGeometryConfig.md)

## Properties

### colors?

> `optional` **colors?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`Float32Array`\<`ArrayBufferLike`\>\>

Defined in: [src/geometry/abstract-mesh-geometry.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-mesh-geometry.ts#L19)

每顶点颜色（可选，长度必须为 顶点数 × 4，RGBA 线性空间）。
仅作为初始数据来源；glTF 构建器会在 `generateMeshData()` 中直接写入 `_colors`，
此时构造函数传入的值不生效（数据优先）。

***

### deferWebGPUInit?

> `optional` **deferWebGPUInit?**: `boolean`

Defined in: [src/geometry/abstract-geometry.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L19)

是否延迟创建 GPU 顶点/索引缓冲。
批量资源导入时可先完成全部 CPU 数据准备，再统一调用 initWebGPUBuffers()。

#### Inherited from

[`AbstractGeometryConfig`](../../abstract-geometry/interfaces/AbstractGeometryConfig.md).[`deferWebGPUInit`](../../abstract-geometry/interfaces/AbstractGeometryConfig.md#deferwebgpuinit)

***

### generateTangents

> **generateTangents**: `boolean`

Defined in: [src/geometry/abstract-mesh-geometry.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-mesh-geometry.ts#L13)

***

### name

> **name**: `string`

Defined in: [src/geometry/abstract-geometry.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L14)

#### Inherited from

[`AbstractGeometryConfig`](../../abstract-geometry/interfaces/AbstractGeometryConfig.md).[`name`](../../abstract-geometry/interfaces/AbstractGeometryConfig.md#name)

***

### subMeshes?

> `optional` **subMeshes?**: readonly [`GeometrySubMesh`](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L27)

可选：子网格 / 材质分段（仅索引几何体有效）。

#### Remarks

在构造函数完成 `generateData()` 后按当前索引数量校验并应用；非索引几何体会忽略并告警。
字段与范围语义见 [GeometrySubMesh](../../geometry-sub-mesh/interfaces/GeometrySubMesh.md)。

#### Inherited from

[`AbstractGeometryConfig`](../../abstract-geometry/interfaces/AbstractGeometryConfig.md).[`subMeshes`](../../abstract-geometry/interfaces/AbstractGeometryConfig.md#submeshes)
