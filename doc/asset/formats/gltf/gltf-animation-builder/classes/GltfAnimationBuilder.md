[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-animation-builder](../README.md) / GltfAnimationBuilder

# Class: GltfAnimationBuilder

Defined in: [src/asset/formats/gltf/gltf-animation-builder.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-animation-builder.ts#L59)

glTF animation -> AnimationClip 构建器。

一个 glTF animation 可能同时驱动多个 skin 的关节，
因此按 (animation, skin) 生成 clip 变体；轨道中的 boneIndex
使用对应 skin 的 nodeToBone 映射。

## Constructors

### Constructor

> **new GltfAnimationBuilder**(`json`, `buffers`, `options?`, `reader?`): `GltfAnimationBuilder`

Defined in: [src/asset/formats/gltf/gltf-animation-builder.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-animation-builder.ts#L65)

#### Parameters

##### json

[`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

##### buffers

`ArrayBuffer`[]

##### options?

[`GltfAnimationBuildOptions`](../interfaces/GltfAnimationBuildOptions.md) = `{}`

##### reader?

[`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

#### Returns

`GltfAnimationBuilder`

## Accessors

### reader

#### Get Signature

> **get** **reader**(): [`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

Defined in: [src/asset/formats/gltf/gltf-animation-builder.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-animation-builder.ts#L76)

##### Returns

[`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

## Methods

### build()

> **build**(`animationIndex`, `skeletonResults`, `options?`): [`GltfAnimationBuildResult`](../interfaces/GltfAnimationBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-animation-builder.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-animation-builder.ts#L81)

构建单个 animation 的所有 skin 变体

#### Parameters

##### animationIndex

`number`

##### skeletonResults

[`GltfSkeletonBuildResult`](../../gltf-skeleton-builder/interfaces/GltfSkeletonBuildResult.md)[]

##### options?

[`GltfAnimationBuildOptions`](../interfaces/GltfAnimationBuildOptions.md) = `{}`

#### Returns

[`GltfAnimationBuildResult`](../interfaces/GltfAnimationBuildResult.md)[]

***

### buildAll()

> **buildAll**(`skeletonResults`, `options?`): [`GltfAnimationBuildResult`](../interfaces/GltfAnimationBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-animation-builder.ts:186](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-animation-builder.ts#L186)

构建全部 animation；会重置本实例内部 clip 名称去重表

#### Parameters

##### skeletonResults

[`GltfSkeletonBuildResult`](../../gltf-skeleton-builder/interfaces/GltfSkeletonBuildResult.md)[]

##### options?

[`GltfAnimationBuildOptions`](../interfaces/GltfAnimationBuildOptions.md) = `{}`

#### Returns

[`GltfAnimationBuildResult`](../interfaces/GltfAnimationBuildResult.md)[]
