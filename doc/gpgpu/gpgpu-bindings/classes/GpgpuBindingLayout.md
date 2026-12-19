[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-bindings](../README.md) / GpgpuBindingLayout

# Class: GpgpuBindingLayout

Defined in: [src/gpgpu/gpgpu-bindings.ts:200](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L200)

计算绑定布局集合。

职责：
 - 把声明式描述转成 `GPUBindGroupLayout` / `GPUPipelineLayout`（惰性创建）；
 - 构造期做能力校验（storage 数量、storage 纹理格式、uniform 大小等）；
 - 提供稳定 `key`（只依赖描述内容），供管线缓存去重。

设备恢复：底层包装成 `GPUBindGroupLayoutResource` / `GPUPipelineLayoutResource`，
由 `ResourceManager.recreateAll()` 统一重建；`pipelineLayout` 使用**布局提供器**，
重建时读取当前 group 布局，不会持有旧设备的布局对象。

## Constructors

### Constructor

> **new GpgpuBindingLayout**(`descs`, `limits?`): `GpgpuBindingLayout`

Defined in: [src/gpgpu/gpgpu-bindings.ts:208](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L208)

#### Parameters

##### descs

[`GpgpuBindGroupLayoutDescs`](../type-aliases/GpgpuBindGroupLayoutDescs.md)

##### limits?

[`GpgpuLimits`](../../gpgpu-limits/classes/GpgpuLimits.md)

#### Returns

`GpgpuBindingLayout`

## Properties

### key

> `readonly` **key**: `string`

Defined in: [src/gpgpu/gpgpu-bindings.ts:201](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L201)

## Accessors

### descs

#### Get Signature

> **get** **descs**(): readonly [`GpgpuBindGroupLayoutDesc`](../interfaces/GpgpuBindGroupLayoutDesc.md)[]

Defined in: [src/gpgpu/gpgpu-bindings.ts:214](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L214)

布局描述（规范化后的副本，按 group 升序）

##### Returns

readonly [`GpgpuBindGroupLayoutDesc`](../interfaces/GpgpuBindGroupLayoutDesc.md)[]

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/gpgpu/gpgpu-bindings.ts:222](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L222)

##### Returns

`boolean`

***

### groupCount

#### Get Signature

> **get** **groupCount**(): `number`

Defined in: [src/gpgpu/gpgpu-bindings.ts:218](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L218)

##### Returns

`number`

***

### pipelineLayout

#### Get Signature

> **get** **pipelineLayout**(): `GPUPipelineLayout`

Defined in: [src/gpgpu/gpgpu-bindings.ts:246](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L246)

管线布局（惰性创建；重建时通过提供器读取当前 group 布局）

##### Returns

`GPUPipelineLayout`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/gpgpu/gpgpu-bindings.ts:269](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L269)

#### Returns

`void`

***

### getGroupLayout()

> **getGroupLayout**(`group?`): `GPUBindGroupLayout`

Defined in: [src/gpgpu/gpgpu-bindings.ts:227](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L227)

取得指定 `@group` 的布局（惰性创建；设备恢复后返回新对象）

#### Parameters

##### group?

`number` = `0`

#### Returns

`GPUBindGroupLayout`

***

### recreate()

> **recreate**(): `void`

Defined in: [src/gpgpu/gpgpu-bindings.ts:261](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-bindings.ts#L261)

手动重建布局资源（设备恢复演练 / 显式重建）。
先重建 group 布局，再重建管线布局，保证提供器读到当前对象。

#### Returns

`void`
