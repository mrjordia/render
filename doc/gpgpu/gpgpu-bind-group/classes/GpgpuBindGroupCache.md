[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-bind-group](../README.md) / GpgpuBindGroupCache

# Class: GpgpuBindGroupCache

Defined in: [src/gpgpu/gpgpu-bind-group.ts:132](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L132)

BindGroup 缓存。

缓存键 = 布局对象 + group + 每条绑定的资源版本：
 - `GpgpuBuffer.revision` / `GpgpuTexture.revision` 在扩容、设备恢复、手动 recreate 时自增；
 - 设备对象变化时整表清空（绑定对象无法跨设备复用）。

动态偏移（`hasDynamicOffset`）不进入缓存：BindGroup 只创建一次，
提交时通过 `setBindGroup(index, bindGroup, offsets)` 传入。

## Constructors

### Constructor

> **new GpgpuBindGroupCache**(`name?`): `GpgpuBindGroupCache`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:138](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L138)

#### Parameters

##### name?

`string` = `'GpgpuBindGroupCache'`

#### Returns

`GpgpuBindGroupCache`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:133](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L133)

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:142](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L142)

##### Returns

`number`

## Methods

### clear()

> **clear**(): `void`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:162](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L162)

#### Returns

`void`

***

### get()

> **get**(`desc`): `GPUBindGroup`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:147](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bind-group.ts#L147)

取得（或创建）BindGroup

#### Parameters

##### desc

[`GpgpuBindGroupDesc`](../interfaces/GpgpuBindGroupDesc.md)

#### Returns

`GPUBindGroup`
