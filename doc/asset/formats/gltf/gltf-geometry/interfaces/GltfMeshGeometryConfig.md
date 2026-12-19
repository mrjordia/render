[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-geometry](../README.md) / GltfMeshGeometryConfig

# Interface: GltfMeshGeometryConfig

Defined in: [src/asset/formats/gltf/gltf-geometry.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry.ts#L10)

glTF 网格几何体配置。

## Extends

- [`AbstractMeshGeometryConfig`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md)

## Extended by

- [`GltfSkinnedMeshGeometryConfig`](GltfSkinnedMeshGeometryConfig.md)

## Properties

### colors?

> `optional` **colors?**: [`Nullable`](../../../../../util/nullable/type-aliases/Nullable.md)\<`Float32Array`\<`ArrayBufferLike`\>\>

Defined in: [src/geometry/abstract-mesh-geometry.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-mesh-geometry.ts#L19)

每顶点颜色（可选，长度必须为 顶点数 × 4，RGBA 线性空间）。
仅作为初始数据来源；glTF 构建器会在 `generateMeshData()` 中直接写入 `_colors`，
此时构造函数传入的值不生效（数据优先）。

#### Inherited from

[`AbstractMeshGeometryConfig`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`colors`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#colors)

***

### deferWebGPUInit?

> `optional` **deferWebGPUInit?**: `boolean`

Defined in: [src/geometry/abstract-geometry.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L19)

是否延迟创建 GPU 顶点/索引缓冲。
批量资源导入时可先完成全部 CPU 数据准备，再统一调用 initWebGPUBuffers()。

#### Inherited from

[`AbstractMeshGeometryConfig`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`deferWebGPUInit`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#deferwebgpuinit)

***

### generateTangents

> **generateTangents**: `boolean`

Defined in: [src/geometry/abstract-mesh-geometry.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-mesh-geometry.ts#L13)

#### Inherited from

[`AbstractMeshGeometryConfig`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`generateTangents`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#generatetangents)

***

### indices

> **indices**: `Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

Defined in: [src/asset/formats/gltf/gltf-geometry.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry.ts#L14)

***

### morphTargets?

> `optional` **morphTargets?**: [`MorphTargetData`](../../../../../geometry/abstract-mesh-geometry/interfaces/MorphTargetData.md)[]

Defined in: [src/asset/formats/gltf/gltf-geometry.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry.ts#L16)

***

### name

> **name**: `string`

Defined in: [src/geometry/abstract-geometry.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L14)

#### Inherited from

[`AbstractMeshGeometryConfig`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`name`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#name)

***

### normals

> **normals**: `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-geometry.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry.ts#L12)

***

### positions

> **positions**: `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-geometry.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry.ts#L11)

***

### subMeshes?

> `optional` **subMeshes?**: readonly [`GeometrySubMesh`](../../../../../geometry/geometry-sub-mesh/interfaces/GeometrySubMesh.md)[]

Defined in: [src/geometry/abstract-geometry.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L27)

可选：子网格 / 材质分段（仅索引几何体有效）。

#### Remarks

在构造函数完成 `generateData()` 后按当前索引数量校验并应用；非索引几何体会忽略并告警。
字段与范围语义见 [GeometrySubMesh](../../../../../geometry/geometry-sub-mesh/interfaces/GeometrySubMesh.md)。

#### Inherited from

[`AbstractMeshGeometryConfig`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`subMeshes`](../../../../../geometry/abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#submeshes)

***

### tangents?

> `optional` **tangents?**: `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/asset/formats/gltf/gltf-geometry.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry.ts#L15)

***

### uvs

> **uvs**: `Float32Array`

Defined in: [src/asset/formats/gltf/gltf-geometry.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry.ts#L13)
