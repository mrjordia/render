[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/clip-cap-system](../README.md) / ClipCapSystem

# Class: ClipCapSystem

Defined in: [src/core/system/clip-cap-system.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/clip-cap-system.ts#L17)

裁剪封口同步系统。

优先级 4800：位于 Transform(1000)/Attachment/Camera/Light/Particle 之后、Render(5000) 之前，
此时目标实体的世界矩阵与本帧裁剪平面都已就绪，cap 面片能在渲染收集命令前完成摆放。

## Extends

- [`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md)

## Constructors

### Constructor

> **new ClipCapSystem**(): `ClipCapSystem`

#### Returns

`ClipCapSystem`

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`constructor`](../../abstract-system/classes/AbstractSystem.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/core/system/abstract-system.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L12)

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`id`](../../abstract-system/classes/AbstractSystem.md#id)

***

### priority

> `readonly` **priority**: [`CLIP_CAP`](../../../../constant/enumerations/SYSTEM_PRIORITY.md#clip_cap) = `SYSTEM_PRIORITY.CLIP_CAP`

Defined in: [src/core/system/clip-cap-system.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/clip-cap-system.ts#L19)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`priority`](../../abstract-system/classes/AbstractSystem.md#priority)

***

### type

> `readonly` **type**: [`CLIP_CAP`](../../../../constant/enumerations/SYSTEM_TYPE.md#clip_cap) = `SYSTEM_TYPE.CLIP_CAP`

Defined in: [src/core/system/clip-cap-system.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/clip-cap-system.ts#L18)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`type`](../../abstract-system/classes/AbstractSystem.md#type)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/system/abstract-system.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L31)

#### Returns

`void`

#### Inherited from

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

> **update**(`_delta`, `entities`, `frameId?`): `void`

Defined in: [src/core/system/clip-cap-system.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/clip-cap-system.ts#L21)

#### Parameters

##### \_delta

`number`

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
