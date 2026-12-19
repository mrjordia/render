[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/gpgpu-system](../README.md) / GpgpuSystem

# Class: GpgpuSystem

Defined in: [src/core/system/gpgpu-system.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/gpgpu-system.ts#L18)

GPGPU 系统（优先级 4900：粒子之后、渲染之前）。

负责每帧推进 `GpgpuComputeComponent`（打包 uniform / 更新 dispatch 规模）；
真正的 dispatch 入队由 `GpgpuPass` 完成，保证"更新在前、入队在后"。

## Extends

- [`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md)

## Constructors

### Constructor

> **new GpgpuSystem**(): `GpgpuSystem`

#### Returns

`GpgpuSystem`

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

> `readonly` **priority**: [`GPGPU`](../../../../constant/enumerations/SYSTEM_PRIORITY.md#gpgpu) = `SYSTEM_PRIORITY.GPGPU`

Defined in: [src/core/system/gpgpu-system.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/gpgpu-system.ts#L20)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`priority`](../../abstract-system/classes/AbstractSystem.md#priority)

***

### type

> `readonly` **type**: [`GPGPU`](../../../../constant/enumerations/SYSTEM_TYPE.md#gpgpu) = `SYSTEM_TYPE.GPGPU`

Defined in: [src/core/system/gpgpu-system.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/gpgpu-system.ts#L19)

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

> **update**(`delta`, `entities`, `frameId?`): `void`

Defined in: [src/core/system/gpgpu-system.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/gpgpu-system.ts#L22)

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
