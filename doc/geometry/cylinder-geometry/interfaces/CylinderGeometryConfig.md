[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/cylinder-geometry](../README.md) / CylinderGeometryConfig

# Interface: CylinderGeometryConfig

Defined in: [src/geometry/cylinder-geometry.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L8)

圆柱几何体配置。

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

### generateTangents

> **generateTangents**: `boolean`

Defined in: [src/geometry/abstract-mesh-geometry.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-mesh-geometry.ts#L13)

#### Inherited from

[`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`generateTangents`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#generatetangents)

***

### height

> **height**: `number`

Defined in: [src/geometry/cylinder-geometry.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L11)

***

### heightSegments

> **heightSegments**: `number`

Defined in: [src/geometry/cylinder-geometry.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L13)

***

### name

> **name**: `string`

Defined in: [src/geometry/abstract-geometry.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/abstract-geometry.ts#L14)

#### Inherited from

[`AbstractMeshGeometryConfig`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md).[`name`](../../abstract-mesh-geometry/interfaces/AbstractMeshGeometryConfig.md#name)

***

### openEnded

> **openEnded**: `boolean`

Defined in: [src/geometry/cylinder-geometry.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L14)

***

### radialSegments

> **radialSegments**: `number`

Defined in: [src/geometry/cylinder-geometry.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L12)

***

### radiusBottom

> **radiusBottom**: `number`

Defined in: [src/geometry/cylinder-geometry.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L10)

***

### radiusTop

> **radiusTop**: `number`

Defined in: [src/geometry/cylinder-geometry.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L9)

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

### thetaLength

> **thetaLength**: `number`

Defined in: [src/geometry/cylinder-geometry.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L16)

***

### thetaStart

> **thetaStart**: `number`

Defined in: [src/geometry/cylinder-geometry.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/cylinder-geometry.ts#L15)
