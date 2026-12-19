[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-asset](../README.md) / GltfAssetResource

# Class: GltfAssetResource

Defined in: [src/asset/formats/gltf/gltf-asset.ts:107](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L107)

glTF/GLB 解析后的可复用模型资源。
几何体、材质、Skeleton、AnimationClip 在多个实例之间共享；
每次 instantiate() 生成独立的 Entity 层级和组件状态。

## Remarks

**多材质边界**：保持“一个 glTF primitive → 独立子实体 + 单材质 `MeshComponent`”的拆分方式，
不自动合并不同顶点布局的 primitive；`recreate()` 通过 `meshComponent.material` 主材质 setter
更新单材质组件。如需合并布局兼容的 primitive，可在构建阶段生成单几何 + `subMeshes`。

## Extends

- [`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md)

## Constructors

### Constructor

> **new GltfAssetResource**(`data`): `GltfAssetResource`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:130](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L130)

#### Parameters

##### data

[`GltfAssetBuildData`](../interfaces/GltfAssetBuildData.md)

#### Returns

`GltfAssetResource`

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`constructor`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#constructor)

## Properties

### animationResults

> `readonly` **animationResults**: [`GltfAnimationBuildResult`](../../gltf-animation-builder/interfaces/GltfAnimationBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:115](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L115)

***

### assetKey

> **assetKey**: `string` = `''`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:109](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L109)

***

### assetType

> `readonly` **assetType**: [`MODEL`](../../../../asset-types/enumerations/ASSET_TYPE.md#model) = `ASSET_TYPE.MODEL`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:110](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L110)

***

### clipResources

> `readonly` **clipResources**: [`AnimationClipResource`](../../gltf-resources/classes/AnimationClipResource.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:117](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L117)

***

### container

> `readonly` **container**: [`GltfContainer`](../../gltf-container/interfaces/GltfContainer.md)

Defined in: [src/asset/formats/gltf/gltf-asset.ts:112](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L112)

***

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/abstract-resource.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L16)

#### Inherited from

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`destroyed`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#destroyed)

***

### geometries

> `readonly` **geometries**: [`AbstractGeometry`](../../../../../geometry/abstract-geometry/classes/AbstractGeometry.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:113](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L113)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`id`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:111](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L111)

***

### primitiveBindings

> `readonly` **primitiveBindings**: `Map`\<`number`, [`GltfPrimitiveBinding`](../interfaces/GltfPrimitiveBinding.md)[]\>

Defined in: [src/asset/formats/gltf/gltf-asset.ts:118](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L118)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`revision`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#revision)

***

### skeletonResources

> `readonly` **skeletonResources**: [`SkeletonResource`](../../gltf-resources/classes/SkeletonResource.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:116](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L116)

***

### skeletonResults

> `readonly` **skeletonResults**: [`GltfSkeletonBuildResult`](../../gltf-skeleton-builder/interfaces/GltfSkeletonBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-asset.ts:114](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L114)

***

### type

> `readonly` **type**: [`MODEL`](../../../../../constant/enumerations/RESOURCE_TYPE.md#model) = `RESOURCE_TYPE.MODEL`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:108](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L108)

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`type`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#type)

## Accessors

### defaultMaterial

#### Get Signature

> **get** **defaultMaterial**(): [`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/asset/formats/gltf/gltf-asset.ts:161](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L161)

##### Returns

[`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)

***

### json

#### Get Signature

> **get** **json**(): [`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

Defined in: [src/asset/formats/gltf/gltf-asset.ts:153](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L153)

##### Returns

[`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

***

### materials

#### Get Signature

> **get** **materials**(): `ReadonlyMap`\<`number`, [`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)\>

Defined in: [src/asset/formats/gltf/gltf-asset.ts:157](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L157)

##### Returns

`ReadonlyMap`\<`number`, [`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)\>

***

### refCount

#### Get Signature

> **get** **refCount**(): `number`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:165](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L165)

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:525](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L525)

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`destroy`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#destroy)

***

### instantiate()

> **instantiate**(`options?`): [`Entity`](../../../../../core/entity/classes/Entity.md)

Defined in: [src/asset/formats/gltf/gltf-asset.ts:186](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L186)

创建模型实例。
返回的根 Entity 需要由调用方加入 Scene：scene.add(root)。

#### Parameters

##### options?

[`GltfInstantiateOptions`](../interfaces/GltfInstantiateOptions.md) = `{}`

#### Returns

[`Entity`](../../../../../core/entity/classes/Entity.md)

***

### recreate()

> **recreate**(): `Promise`\<`void`\>

Defined in: [src/asset/formats/gltf/gltf-asset.ts:457](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L457)

设备丢失后重建资源。
几何体 Buffer 由 ResourceManager 统一 recreate；
材质在这里重新构建并替换实例上的引用。

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`recreate`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#recreate)

***

### release()

> **release**(): `void`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:175](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L175)

#### Returns

`void`

***

### retain()

> **retain**(): `this`

Defined in: [src/asset/formats/gltf/gltf-asset.ts:169](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/formats/gltf/gltf-asset.ts#L169)

#### Returns

`this`
