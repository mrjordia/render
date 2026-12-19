[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/transform-system](../README.md) / TransformSystem

# Class: TransformSystem

Defined in: [src/core/system/transform-system.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L59)

变换系统：每帧自根到叶更新实体世界矩阵（并向上传播"本地未变则跳过"的优化）。

## Extends

- [`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md)

## Constructors

### Constructor

> **new TransformSystem**(): `TransformSystem`

Defined in: [src/core/system/transform-system.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L77)

#### Returns

`TransformSystem`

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

> `readonly` **priority**: `number` = `SYSTEM_PRIORITY.TRANSFORM`

Defined in: [src/core/system/transform-system.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L62)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`priority`](../../abstract-system/classes/AbstractSystem.md#priority)

***

### type

> `readonly` **type**: [`TRANSFORM`](../../../../constant/enumerations/SYSTEM_TYPE.md#transform) = `SYSTEM_TYPE.TRANSFORM`

Defined in: [src/core/system/transform-system.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L61)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`type`](../../abstract-system/classes/AbstractSystem.md#type)

## Accessors

### bindGroupLayout

#### Get Signature

> **get** **bindGroupLayout**(): `GPUBindGroupLayout`

Defined in: [src/core/system/transform-system.ts:153](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L153)

##### Returns

`GPUBindGroupLayout`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/system/transform-system.ts:157](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L157)

#### Returns

`void`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`destroy`](../../abstract-system/classes/AbstractSystem.md#destroy)

***

### getObjectData()

> **getObjectData**(`objectId`, `boneBuffer?`): [`ObjectData`](../../object-data/classes/ObjectData.md)

Defined in: [src/core/system/transform-system.ts:110](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L110)

#### Parameters

##### objectId

`string`

##### boneBuffer?

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\> = `null`

#### Returns

[`ObjectData`](../../object-data/classes/ObjectData.md)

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

Defined in: [src/core/system/transform-system.ts:124](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L124)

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
