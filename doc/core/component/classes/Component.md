[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/component](../README.md) / Component

# Abstract Class: Component

Defined in: [src/core/component.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L22)

组件抽象基类（Ecs 组件）。

## Remarks

组件通过 [COMPONENT\_TYPE](../../../constant/enumerations/COMPONENT_TYPE.md) 标识类型，挂载到 [Entity](../../entity/classes/Entity.md) 上并参与系统更新。
生命周期：`onAttach`（挂载）→ 每帧由系统读取 → `onDetach`（卸载）→ `destroy`（释放资源）。

## Extended by

- [`AnimationComponent`](../../../animation/animation-component/classes/AnimationComponent.md)
- [`BoneAttachmentComponent`](../../../animation/bone-attachment-component/classes/BoneAttachmentComponent.md)
- [`MorphComponent`](../../../animation/morph-component/classes/MorphComponent.md)
- [`SkeletonComponent`](../../../animation/skeleton-component/classes/SkeletonComponent.md)
- [`AbstractCameraComponent`](../../../camera/abstract-camera-component/classes/AbstractCameraComponent.md)
- [`TransformComponent`](../../transform-component/classes/TransformComponent.md)
- [`GpgpuComputeComponent`](../../../gpgpu/gpgpu-compute-component/classes/GpgpuComputeComponent.md)
- [`ClipCapComponent`](../../../graphic/clip-cap-component/classes/ClipCapComponent.md)
- [`GraphicComponent`](../../../graphic/graphic-component/classes/GraphicComponent.md)
- [`AbstractLightComponent`](../../../light/abstract-light-component/classes/AbstractLightComponent.md)

## Constructors

### Constructor

> **new Component**(`type`, `config?`): `Component`

Defined in: [src/core/component.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L29)

#### Parameters

##### type

[`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

##### config?

[`ComponentConfig`](../interfaces/ComponentConfig.md) = `{}`

#### Returns

`Component`

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L27)

***

### entity

> **entity**: [`Entity`](../../entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L26)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L23)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L24)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L25)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/component.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L46)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../entity/classes/Entity.md)

#### Returns

`void`

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L38)

#### Returns

`void`
