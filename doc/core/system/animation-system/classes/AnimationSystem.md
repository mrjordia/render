[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/animation-system](../README.md) / AnimationSystem

# Class: AnimationSystem

Defined in: [src/core/system/animation-system.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/animation-system.ts#L46)

动画系统：推进动画组件（采样、混合、写入 Transform / 骨骼）。

## Extends

- [`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md)

## Constructors

### Constructor

> **new AnimationSystem**(): `AnimationSystem`

Defined in: [src/core/system/animation-system.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/animation-system.ts#L83)

#### Returns

`AnimationSystem`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`constructor`](../../abstract-system/classes/AbstractSystem.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/core/system/abstract-system.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L12)

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`id`](../../abstract-system/classes/AbstractSystem.md#id)

***

### priority

> `readonly` **priority**: [`ANIMATION`](../../../../constant/enumerations/SYSTEM_PRIORITY.md#animation) = `SYSTEM_PRIORITY.ANIMATION`

Defined in: [src/core/system/animation-system.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/animation-system.ts#L48)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`priority`](../../abstract-system/classes/AbstractSystem.md#priority)

***

### type

> `readonly` **type**: [`ANIMATION`](../../../../constant/enumerations/SYSTEM_TYPE.md#animation) = `SYSTEM_TYPE.ANIMATION`

Defined in: [src/core/system/animation-system.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/animation-system.ts#L47)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`type`](../../abstract-system/classes/AbstractSystem.md#type)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/system/animation-system.ts:736](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/animation-system.ts#L736)

#### Returns

`void`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`destroy`](../../abstract-system/classes/AbstractSystem.md#destroy)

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

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`render`](../../abstract-system/classes/AbstractSystem.md#render)

***

### update()

> **update**(`delta`, `entities`, `frameId?`): `void`

Defined in: [src/core/system/animation-system.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/animation-system.ts#L92)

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

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`update`](../../abstract-system/classes/AbstractSystem.md#update)
