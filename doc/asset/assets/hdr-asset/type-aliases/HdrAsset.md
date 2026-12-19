[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/assets/hdr-asset](../README.md) / HdrAsset

# Type Alias: HdrAsset

> **HdrAsset** = [`HdrTexture`](../../../../texture/hdr-texture/classes/HdrTexture.md) & [`Asset`](../../../asset-types/interfaces/Asset.md)

Defined in: [src/asset/assets/hdr-asset.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/assets/hdr-asset.ts#L10)

HDR 环境贴图资产。

与 `ImageAsset` 一致：资产对象就是纹理本身（`HdrTexture` 已实现 `Asset`），
不额外包一层，避免材质层再解引用。
