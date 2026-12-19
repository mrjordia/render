[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-resources](../README.md) / AnimationClipResource

# Class: AnimationClipResource

Defined in: [src/asset/formats/gltf/gltf-resources.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L61)

可复用的动画剪辑资源包装。

## Remarks

把 glTF 解析出的动画（[GltfAnimationBuildResult](../../gltf-animation-builder/interfaces/GltfAnimationBuildResult.md)）包装为可被 [ResourceManager](../../../../../core/resource/resource-manager/classes/ResourceManager.md)
统一管理的 CPU 资源，供多个动画实例共享。

## Extends

- [`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md)

## Constructors

### Constructor

> **new AnimationClipResource**(`name`, `result`): `AnimationClipResource`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L69)

#### Parameters

##### name

`string`

资源名称（用于调试 / 缓存键）

##### result

[`GltfAnimationBuildResult`](../../gltf-animation-builder/interfaces/GltfAnimationBuildResult.md)

动画构建结果

#### Returns

`AnimationClipResource`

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

Defined in: [src/asset/formats/gltf/gltf-resources.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L70)

资源名称（用于调试 / 缓存键）

***

### result

> `readonly` **result**: [`GltfAnimationBuildResult`](../../gltf-animation-builder/interfaces/GltfAnimationBuildResult.md)

Defined in: [src/asset/formats/gltf/gltf-resources.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L71)

动画构建结果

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

> `readonly` **type**: [`ANIMATION_CLIP`](../../../../../constant/enumerations/RESOURCE_TYPE.md#animation_clip) = `RESOURCE_TYPE.ANIMATION_CLIP`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L63)

资源类型（`ANIMATION_CLIP`）。

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`type`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#type)

## Accessors

### clip

#### Get Signature

> **get** **clip**(): [`AnimationClip`](../../../../../animation/animation-clip/classes/AnimationClip.md)

Defined in: [src/asset/formats/gltf/gltf-resources.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L81)

底层动画剪辑对象。

##### Returns

[`AnimationClip`](../../../../../animation/animation-clip/classes/AnimationClip.md)

动画剪辑实例

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L86)

标记为已销毁（纯 CPU 数据，无 GPU 资源需要释放）。

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`destroy`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#destroy)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/asset/formats/gltf/gltf-resources.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-resources.ts#L91)

设备恢复时调用：纯 CPU 数据无需重建，仅递增 revision 通知依赖方。

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md).[`recreate`](../../../../../core/resource/abstract-resource/classes/AbstractResource.md#recreate)
