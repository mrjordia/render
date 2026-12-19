[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/resource/gpu-buffer-resource](../README.md) / GPUBufferResource

# Class: GPUBufferResource

Defined in: [src/core/resource/gpu-buffer-resource.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L10)

`GPUBuffer` 资源封装（含尺寸与写入辅助）。

## Extends

- [`AbstractResource`](../../abstract-resource/classes/AbstractResource.md)

## Constructors

### Constructor

> **new GPUBufferResource**(`desc`, `data?`): `GPUBufferResource`

Defined in: [src/core/resource/gpu-buffer-resource.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L18)

#### Parameters

##### desc

`GPUBufferDescriptor`

##### data?

`ArrayBufferView`\<`ArrayBufferLike`\>

#### Returns

`GPUBufferResource`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`constructor`](../../abstract-resource/classes/AbstractResource.md#constructor)

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/gpu-buffer-resource.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L12)

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`destroyed`](../../abstract-resource/classes/AbstractResource.md#destroyed)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L15)

#### Inherited from

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`id`](../../abstract-resource/classes/AbstractResource.md#id)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

#### Inherited from

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`revision`](../../abstract-resource/classes/AbstractResource.md#revision)

***

### type

> `readonly` **type**: [`BUFFER`](../../../../constant/enumerations/RESOURCE_TYPE.md#buffer) = `RESOURCE_TYPE.BUFFER`

Defined in: [src/core/resource/gpu-buffer-resource.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L11)

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`type`](../../abstract-resource/classes/AbstractResource.md#type)

## Accessors

### buffer

#### Get Signature

> **get** **buffer**(): `GPUBuffer`

Defined in: [src/core/resource/gpu-buffer-resource.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L27)

##### Returns

`GPUBuffer`

***

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: [src/core/resource/gpu-buffer-resource.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L33)

底层缓冲字节大小

##### Returns

`number`

***

### sourceData

#### Get Signature

> **get** **sourceData**(): `ArrayBufferView`\<`ArrayBufferLike`\> \| `undefined`

Defined in: [src/core/resource/gpu-buffer-resource.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L38)

设备丢失恢复时用于重建的数据源

##### Returns

`ArrayBufferView`\<`ArrayBufferLike`\> \| `undefined`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/resource/gpu-buffer-resource.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L87)

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`destroy`](../../abstract-resource/classes/AbstractResource.md#destroy)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/core/resource/gpu-buffer-resource.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L94)

重建底层 GPU 资源。
CPU 资源（骨架、动画剪辑等）可实现为空操作；
需要异步恢复的资源（纹理重新下载等）可返回 Promise。

#### Returns

`void`

#### Overrides

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md).[`recreate`](../../abstract-resource/classes/AbstractResource.md#recreate)

***

### setSourceData()

> **setSourceData**(`data`): `void`

Defined in: [src/core/resource/gpu-buffer-resource.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L47)

显式指定重建数据源。
适用于"缓冲由外部按区间更新"的场景（如实例矩阵）：重建时必须回放完整数据，
但不能让区间写入的数据视图覆盖它。

#### Parameters

##### data

`ArrayBufferView`

#### Returns

`void`

***

### write()

> **write**(`data`, `offset`): `void`

Defined in: [src/core/resource/gpu-buffer-resource.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L59)

#### Parameters

##### data

`ArrayBufferView`

##### offset

`number`

#### Returns

`void`

***

### writeRange()

> **writeRange**(`data`, `bufferByteOffset`, `dataElementOffset`, `elementCount`): `void`

Defined in: [src/core/resource/gpu-buffer-resource.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/gpu-buffer-resource.ts#L76)

写入缓冲的一段区间（实例矩阵等增量更新使用）。

#### Parameters

##### data

`ArrayBufferView`

数据视图

##### bufferByteOffset

`number`

目标缓冲的字节偏移（WebGPU 要求 4 字节对齐）

##### dataElementOffset

`number`

数据视图内的元素偏移（非字节数）

##### elementCount

`number`

写入元素个数（非字节数）

#### Returns

`void`
