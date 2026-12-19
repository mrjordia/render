[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-skeleton-builder](../README.md) / GltfSkeletonBuilder

# Class: GltfSkeletonBuilder

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L49)

glTF skin -> Skeleton 构建器。
负责读取 joints / inverseBindMatrices、建立骨骼父子关系、
根据 MAX_BONES 裁剪并生成关节索引重映射。

## Constructors

### Constructor

> **new GltfSkeletonBuilder**(`json`, `buffers`, `options?`, `reader?`): `GltfSkeletonBuilder`

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L56)

#### Parameters

##### json

[`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

##### buffers

`ArrayBuffer`[]

##### options?

[`GltfSkeletonBuildOptions`](../interfaces/GltfSkeletonBuildOptions.md) = `{}`

##### reader?

[`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

#### Returns

`GltfSkeletonBuilder`

## Accessors

### reader

#### Get Signature

> **get** **reader**(): [`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L67)

##### Returns

[`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

## Methods

### build()

> **build**(`skinIndex`, `options?`): [`GltfSkeletonBuildResult`](../interfaces/GltfSkeletonBuildResult.md)

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L72)

构建指定 skin

#### Parameters

##### skinIndex

`number`

##### options?

[`GltfSkeletonBuildOptions`](../interfaces/GltfSkeletonBuildOptions.md) = `{}`

#### Returns

[`GltfSkeletonBuildResult`](../interfaces/GltfSkeletonBuildResult.md)

***

### buildAll()

> **buildAll**(`options?`): [`GltfSkeletonBuildResult`](../interfaces/GltfSkeletonBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-skeleton-builder.ts:159](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-skeleton-builder.ts#L159)

构建全部 skin

#### Parameters

##### options?

[`GltfSkeletonBuildOptions`](../interfaces/GltfSkeletonBuildOptions.md) = `{}`

#### Returns

[`GltfSkeletonBuildResult`](../interfaces/GltfSkeletonBuildResult.md)[]
