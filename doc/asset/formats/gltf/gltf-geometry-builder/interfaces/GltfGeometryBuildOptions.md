[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-geometry-builder](../README.md) / GltfGeometryBuildOptions

# Interface: GltfGeometryBuildOptions

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L26)

glTF 几何构建选项。

## Properties

### deferWebGPUInit?

> `optional` **deferWebGPUInit?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L40)

为 true 时仅准备 CPU 数据，不创建 GPU Buffer

***

### generateTangents?

> `optional` **generateTangents?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L33)

无 TANGENT 属性时是否根据 UV 自动生成切线，默认 true

***

### jointRemap?

> `optional` **jointRemap?**: `Int32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L38)

骨骼索引重映射，由 Skeleton 构建阶段提供。
oldJointIndex -> newBoneIndex，-1 表示该骨骼已被裁剪。

***

### skinned?

> `optional` **skinned?**: [`GltfSkinnedMode`](../type-aliases/GltfSkinnedMode.md)

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L31)

是否构建蒙皮几何体。
auto：同时存在 JOINTS_0 与 WEIGHTS_0 时构建蒙皮几何体，否则静态网格。
