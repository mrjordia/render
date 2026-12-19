[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-compute-component](../README.md) / GpgpuComputeComponent

# Class: GpgpuComputeComponent

Defined in: [src/gpgpu/gpgpu-compute-component.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L26)

GPGPU 计算组件。

与粒子组件的结构保持一致：
 - `GpgpuSystem` 每帧调用 `update()`（打包 uniform / 推进内部时间）；
 - `GpgpuPass` 每帧遍历实体调用 `enqueue()`（转成 ComputeDispatch 命令）。

说明：组件只负责"驱动"，不持有缓冲/管线；资源仍在 `GpgpuRunner` 及其作业中。

## Extends

- [`Component`](../../../core/component/classes/Component.md)

## Constructors

### Constructor

> **new GpgpuComputeComponent**(`config`): `GpgpuComputeComponent`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L32)

#### Parameters

##### config

[`GpgpuComputeComponentConfig`](../interfaces/GpgpuComputeComponentConfig.md)

#### Returns

`GpgpuComputeComponent`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`constructor`](../../../core/component/classes/Component.md#constructor)

## Properties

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

### runner

> `readonly` **runner**: [`GpgpuRunner`](../../gpgpu-runner/classes/GpgpuRunner.md)

Defined in: [src/gpgpu/gpgpu-compute-component.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L27)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L25)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`type`](../../../core/component/classes/Component.md#type)

## Accessors

### isPaused

#### Get Signature

> **get** **isPaused**(): `boolean`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L42)

##### Returns

`boolean`

***

### ownsRunner

#### Get Signature

> **get** **ownsRunner**(): `boolean`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L46)

##### Returns

`boolean`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L72)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`destroy`](../../../core/component/classes/Component.md#destroy)

***

### enqueue()

> **enqueue**(`queue`): `number`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L57)

由 GpgpuPass 每帧调用；返回本次入队的作业数

#### Parameters

##### queue

[`RenderCommandQueue`](../../../core/render/render-command-queue/classes/RenderCommandQueue.md)

#### Returns

`number`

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

### pause()

> **pause**(): `this`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L62)

#### Returns

`this`

***

### play()

> **play**(): `this`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L67)

#### Returns

`this`

***

### update()

> **update**(`delta`, `frameId?`): `void`

Defined in: [src/gpgpu/gpgpu-compute-component.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-compute-component.ts#L51)

由 GpgpuSystem 每帧调用

#### Parameters

##### delta

`number`

##### frameId?

`number` = `0`

#### Returns

`void`
