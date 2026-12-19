[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-types](../README.md) / VideoAssetOptions

# Interface: VideoAssetOptions

Defined in: [src/asset/asset-types.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L107)

视频资产选项。

## Properties

### autoplay?

> `optional` **autoplay?**: `boolean`

Defined in: [src/asset/asset-types.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L111)

加载完成是否自动播放，默认 false

***

### autoUpdate?

> `optional` **autoUpdate?**: `boolean`

Defined in: [src/asset/asset-types.ts:116](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L116)

是否由 VideoAsset 自动上传视频帧，默认 true

***

### crossOrigin?

> `optional` **crossOrigin?**: `string`

Defined in: [src/asset/asset-types.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L113)

***

### fallback?

> `optional` **fallback?**: `"reject"` \| `"black"`

Defined in: [src/asset/asset-types.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L118)

加载失败策略，默认 'reject'；暂未实现 black 兜底

***

### loop?

> `optional` **loop?**: `boolean`

Defined in: [src/asset/asset-types.ts:108](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L108)

***

### muted?

> `optional` **muted?**: `boolean`

Defined in: [src/asset/asset-types.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L109)

***

### playsInline?

> `optional` **playsInline?**: `boolean`

Defined in: [src/asset/asset-types.ts:112](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L112)

***

### texture?

> `optional` **texture?**: `Partial`\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>

Defined in: [src/asset/asset-types.ts:114](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L114)
