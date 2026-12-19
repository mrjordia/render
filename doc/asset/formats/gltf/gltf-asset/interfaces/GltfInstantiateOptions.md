[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-asset](../README.md) / GltfInstantiateOptions

# Interface: GltfInstantiateOptions

Defined in: [src/asset/formats/gltf/gltf-asset.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L57)

glTF 实例化选项。

## Properties

### attachAnimationComponent?

> `optional` **attachAnimationComponent?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L64)

是否为骨骼节点自动挂载 AnimationComponent，默认 true

***

### castShadow?

> `optional` **castShadow?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L60)

***

### layerMask?

> `optional` **layerMask?**: `number`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L72)

所有 primitive 实体的渲染层掩码（32 位）。

#### Remarks

写入每个 primitive 实体（其 `MeshComponent` 未显式覆盖 `layerMask`，因此自动继承）；
省略时保持默认第 0 层。适合把整个模型一次性放到 UI / 预览 / 编辑器专用层。

***

### receiveShadow?

> `optional` **receiveShadow?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L61)

***

### rootName?

> `optional` **rootName?**: `string`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L62)

***

### sceneIndex?

> `optional` **sceneIndex?**: `number`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-asset.ts#L59)

要实例化的 scene 索引，默认 glTF scene 字段或 0
