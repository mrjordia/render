[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/gltf-loader](../README.md) / GltfLoader

# Class: GltfLoader

Defined in: [src/asset/loaders/gltf-loader.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L56)

glTF/GLB 兼容 facade。

- load() 保持原有分散入口；
- 内部委托 GltfModelLoader → AssetStore 共享缓存/引用计数；
- parse() 提供无缓存的高级解析入口。

## Constructors

### Constructor

> **new GltfLoader**(`loader?`, `parser?`): `GltfLoader`

Defined in: [src/asset/loaders/gltf-loader.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L69)

#### Parameters

##### loader?

[`GltfModelLoader`](../../gltf-model-loader/classes/GltfModelLoader.md) = `GltfModelLoader.instance`

##### parser?

[`GltfParser`](../../../formats/gltf/gltf-parser/classes/GltfParser.md)

#### Returns

`GltfLoader`

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `GltfLoader`

Defined in: [src/asset/loaders/gltf-loader.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L59)

##### Returns

`GltfLoader`

## Methods

### load()

> **load**(`url`, `options?`): `Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

Defined in: [src/asset/loaders/gltf-loader.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L78)

加载并解析 glTF/GLB，返回可复用的模型资源

#### Parameters

##### url

`string`

##### options?

[`GltfLoadOptions`](../interfaces/GltfLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

***

### loadDescriptor()

> **loadDescriptor**(`descriptor`, `options?`): `Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

Defined in: [src/asset/loaders/gltf-loader.ts:89](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L89)

直接使用统一描述符加载，供 AssetSystem / 高级调用方使用

#### Parameters

##### descriptor

[`AssetDescriptor`](../../../asset-types/interfaces/AssetDescriptor.md)\<[`MODEL`](../../../asset-types/enumerations/ASSET_TYPE.md#model)\>

##### options?

[`AssetLoadOptions`](../../../asset-loader/interfaces/AssetLoadOptions.md)

#### Returns

`Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

***

### parse()

> **parse**(`url`, `options?`): `Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

Defined in: [src/asset/loaders/gltf-loader.ts:97](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L97)

无缓存解析；返回资产带 +1 引用，调用方需 release

#### Parameters

##### url

`string`

##### options?

[`GltfLoadOptions`](../interfaces/GltfLoadOptions.md) = `{}`

#### Returns

`Promise`\<[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)\>

***

### release()

> **release**(`asset`): `void`

Defined in: [src/asset/loaders/gltf-loader.ts:108](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L108)

释放一次引用；实际销毁由 AssetStore 决定

#### Parameters

##### asset

[`GltfAssetResource`](../../../formats/gltf/gltf-asset/classes/GltfAssetResource.md)

#### Returns

`void`
