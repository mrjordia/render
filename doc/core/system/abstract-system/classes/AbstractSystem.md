[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/abstract-system](../README.md) / AbstractSystem

# Abstract Class: AbstractSystem

Defined in: [src/core/system/abstract-system.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L11)

系统抽象基类（实现 [DestroyableResource](../../../../util/destroyable/interfaces/DestroyableResource.md)）：按 `priority` 每帧执行 update / render。

## Extended by

- [`AnimationSystem`](../../animation-system/classes/AnimationSystem.md)
- [`AttachmentSystem`](../../attachment-system/classes/AttachmentSystem.md)
- [`CameraSystem`](../../camera-system/classes/CameraSystem.md)
- [`ClipCapSystem`](../../clip-cap-system/classes/ClipCapSystem.md)
- [`GpgpuSystem`](../../gpgpu-system/classes/GpgpuSystem.md)
- [`LightSystem`](../../light-system/classes/LightSystem.md)
- [`ParticleSystem`](../../particle-system/classes/ParticleSystem.md)
- [`RenderSystem`](../../render-system/classes/RenderSystem.md)
- [`TransformSystem`](../../transform-system/classes/TransformSystem.md)

## Implements

- [`DestroyableResource`](../../../../util/destroyable/interfaces/DestroyableResource.md)

## Constructors

### Constructor

> **new AbstractSystem**(): `AbstractSystem`

#### Returns

`AbstractSystem`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/core/system/abstract-system.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L12)

***

### priority

> `abstract` `readonly` **priority**: `number`

Defined in: [src/core/system/abstract-system.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L14)

***

### type

> `abstract` `readonly` **type**: [`SYSTEM_TYPE`](../../../../constant/enumerations/SYSTEM_TYPE.md)

Defined in: [src/core/system/abstract-system.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L13)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/system/abstract-system.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L31)

#### Returns

`void`

#### Implementation of

[`DestroyableResource`](../../../../util/destroyable/interfaces/DestroyableResource.md).[`destroy`](../../../../util/destroyable/interfaces/DestroyableResource.md#destroy)

***

### render()?

> `optional` **render**(`entities`, `viewport?`): `void`

Defined in: [src/core/system/abstract-system.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L29)

#### Parameters

##### entities

[`Entity`](../../../entity/classes/Entity.md)[]

##### viewport?

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

***

### update()?

> `optional` **update**(`delta`, `entities`, `frameId?`): `void`

Defined in: [src/core/system/abstract-system.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L27)

#### Parameters

##### delta

`number`

帧间隔（秒）

##### entities

[`Entity`](../../../entity/classes/Entity.md)[]

场景根实体

##### frameId?

`number`

引擎帧号；用于跨 Viewport 去重，可省略

#### Returns

`void`
