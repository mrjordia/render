[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/model-asset](../README.md) / ModelAsset

# Type Alias: ModelAsset

> **ModelAsset** = [`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md) & [`Asset`](../../../asset-types/interfaces/Asset.md)

Defined in: [src/asset/assets/model-asset.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/model-asset.ts#L10)

模型资产。
设计决策：复用 GltfAssetResource 作为资产对象，保持 GltfLoader 现有返回值兼容。
