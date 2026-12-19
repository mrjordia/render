[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/image-asset](../README.md) / ImageAsset

# Type Alias: ImageAsset

> **ImageAsset** = [`ImageTexture`](../../../../texture/image-texture/classes/ImageTexture.md) & [`Asset`](../../../asset-types/interfaces/Asset.md)

Defined in: [src/asset/assets/image-asset.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/image-asset.ts#L8)

图片资产。
设计决策：资产对象即 ImageTexture 本身，避免材质层再包一层。
