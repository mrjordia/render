[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/attachment-system](../README.md) / AttachmentSystem

# Class: AttachmentSystem

Defined in: [src/core/system/attachment-system.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/attachment-system.ts#L13)

骨骼挂点系统。
在 TransformSystem 之后、渲染之前，把附加实体同步到骨骼世界矩阵。

## Extends

- [`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md)

## Constructors

### Constructor

> **new AttachmentSystem**(): `AttachmentSystem`

#### Returns

`AttachmentSystem`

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

> `readonly` **priority**: [`ATTACHMENT`](../../../../constant/enumerations/SYSTEM_PRIORITY.md#attachment) = `SYSTEM_PRIORITY.ATTACHMENT`

Defined in: [src/core/system/attachment-system.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/attachment-system.ts#L15)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`priority`](../../abstract-system/classes/AbstractSystem.md#priority)

***

### type

> `readonly` **type**: [`ATTACHMENT`](../../../../constant/enumerations/SYSTEM_TYPE.md#attachment) = `SYSTEM_TYPE.ATTACHMENT`

Defined in: [src/core/system/attachment-system.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/attachment-system.ts#L14)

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

> **update**(`_delta`, `entities`): `void`

Defined in: [src/core/system/attachment-system.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/attachment-system.ts#L21)

#### Parameters

##### \_delta

`number`

##### entities

[`Entity`](../../../entity/classes/Entity.md)[]

场景根实体

#### Returns

`void`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`update`](../../abstract-system/classes/AbstractSystem.md#update)
