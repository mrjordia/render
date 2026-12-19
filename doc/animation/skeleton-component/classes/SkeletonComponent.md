[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/skeleton-component](../README.md) / SkeletonComponent

# Class: SkeletonComponent

Defined in: [src/animation/skeleton-component.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L12)

骨骼组件：为蒙皮网格提供骨骼层级与动画目标（骨骼世界矩阵 / 调色板）。

## Extends

- [`Component`](../../../core/component/classes/Component.md)

## Constructors

### Constructor

> **new SkeletonComponent**(`skeleton`, `config?`): `SkeletonComponent`

Defined in: [src/animation/skeleton-component.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L28)

#### Parameters

##### skeleton

[`Skeleton`](../../skeleton/classes/Skeleton.md)

##### config?

[`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md) = `{}`

#### Returns

`SkeletonComponent`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`constructor`](../../../core/component/classes/Component.md#constructor)

## Properties

### boneCount

> `readonly` **boneCount**: `number`

Defined in: [src/animation/skeleton-component.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L15)

实际骨骼数量（调色板有效区间）

***

### boneWorldMatrices

> `readonly` **boneWorldMatrices**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)[]

Defined in: [src/animation/skeleton-component.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L17)

模型空间下的骨骼世界矩阵数组

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L27)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`enabled`](../../../core/component/classes/Component.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L26)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`entity`](../../../core/component/classes/Component.md#entity)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L23)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`id`](../../../core/component/classes/Component.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L24)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`name`](../../../core/component/classes/Component.md#name)

***

### needUpdate

> **needUpdate**: `boolean` = `true`

Defined in: [src/animation/skeleton-component.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L26)

***

### skeleton

> `readonly` **skeleton**: [`Skeleton`](../../skeleton/classes/Skeleton.md)

Defined in: [src/animation/skeleton-component.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L13)

***

### skinPalette

> `readonly` **skinPalette**: `Float32Array`

Defined in: [src/animation/skeleton-component.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L19)

蒙皮矩阵调色板（列主序 mat4 数组），直接供 GPU 使用

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L25)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`type`](../../../core/component/classes/Component.md#type)

## Accessors

### bufferResource

#### Get Signature

> **get** **bufferResource**(): [`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)

Defined in: [src/animation/skeleton-component.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L57)

获取 GPU 缓冲区，懒加载创建

##### Returns

[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/animation/skeleton-component.ts:95](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L95)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`destroy`](../../../core/component/classes/Component.md#destroy)

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onAttach`](../../../core/component/classes/Component.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onDetach`](../../../core/component/classes/Component.md#ondetach)

***

### uploadPalette()

> **uploadPalette**(`full?`): `void`

Defined in: [src/animation/skeleton-component.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton-component.ts#L83)

将当前调色板数据写入 GPU。

#### Parameters

##### full?

`boolean` = `false`

true 时写入完整 MAX_BONES（设备恢复后需要恢复 identity 尾段）；
            false 时只写实际骨骼区间。

#### Returns

`void`
