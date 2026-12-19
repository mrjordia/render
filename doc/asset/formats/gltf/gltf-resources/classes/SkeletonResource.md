[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-resources](../README.md) / SkeletonResource

# Class: SkeletonResource

Defined in: [src/asset/formats/gltf/gltf-resources.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L17)

可复用的骨架资源包装。

## Remarks

把 glTF 解析出的骨架（[GltfSkeletonBuildResult](../../gltf-skeleton-builder/interfaces/GltfSkeletonBuildResult.md)）包装为可被 [ResourceManager](../../../../../core/resource/resource-manager/classes/ResourceManager.md)
统一管理的 CPU 资源，供多个蒙皮网格实例共享。

## Extends

- [`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md)

## Constructors

### Constructor

> **new SkeletonResource**(`name`, `result`): `SkeletonResource`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L25)

#### Parameters

##### name

`string`

资源名称（用于调试 / 缓存键）

##### result

[`GltfSkeletonBuildResult`](../../gltf-skeleton-builder/interfaces/GltfSkeletonBuildResult.md)

骨架构建结果

#### Returns

`SkeletonResource`

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`constructor`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#constructor)

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/abstract-resource.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L16)

#### Inherited from

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`destroyed`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#destroyed)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`id`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L26)

资源名称（用于调试 / 缓存键）

***

### result

> `readonly` **result**: [`GltfSkeletonBuildResult`](../../gltf-skeleton-builder/interfaces/GltfSkeletonBuildResult.md)

Defined in: [src/asset/formats/gltf/gltf-resources.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L27)

骨架构建结果

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`revision`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#revision)

***

### type

> `readonly` **type**: [`SKELETON`](../../../../../constant/enumerations/RESOURCE_TYPE.md#skeleton) = `RESOURCE_TYPE.SKELETON`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L19)

资源类型（`SKELETON`）。

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`type`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#type)

## Accessors

### skeleton

#### Get Signature

> **get** **skeleton**(): [`Skeleton`](../../../../../animation/skeleton/classes/Skeleton.md)

Defined in: [src/asset/formats/gltf/gltf-resources.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L37)

底层骨架对象。

##### Returns

[`Skeleton`](../../../../../animation/skeleton/classes/Skeleton.md)

骨架实例

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L42)

标记为已销毁（纯 CPU 数据，无 GPU 资源需要释放）。

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`destroy`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#destroy)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L47)

设备恢复时调用：纯 CPU 数据无需重建，仅递增 revision 通知依赖方。

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`recreate`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#recreate)
