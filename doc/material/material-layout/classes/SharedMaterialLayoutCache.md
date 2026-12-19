[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-layout](../README.md) / SharedMaterialLayoutCache

# Class: SharedMaterialLayoutCache

Defined in: [src/material/material-layout.ts:220](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L220)

共享材质绑定布局缓存：按 [MaterialBindGroupLayout](MaterialBindGroupLayout.md).signature 复用
`GPUBindGroupLayoutResource`，避免同 schema 多材质实例重复创建布局与管线。

## Remarks

- 通过引用计数管理生命周期：材质首次使用共享布局时 `acquire`，失效 / 销毁时 `release`；
  引用计数归零才释放 GPU 资源；
- 注册到 [ResourceManager](../../../core/resource/resource-manager/classes/ResourceManager.md)，设备丢失恢复时由资源管理器统一 `recreate()`；
- 共享布局要求所有使用相同签名的材质在 `setBindGroupEntries` 中按相同 binding 槽位提供资源；
- 引擎销毁时应调用 [clear](#clear) 释放缓存（旧资源由 ResourceManager 同步销毁）。

## Accessors

### size

#### Get Signature

> **get** **size**(): `number`

Defined in: [src/material/material-layout.ts:234](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L234)

当前缓存的共享布局数量（诊断用）。

##### Returns

`number`

***

### instance

#### Get Signature

> **get** `static` **instance**(): `SharedMaterialLayoutCache`

Defined in: [src/material/material-layout.ts:224](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L224)

全局单例（懒创建）。

##### Returns

`SharedMaterialLayoutCache`

## Methods

### acquire()

> **acquire**(`layout`): [`GPUBindGroupLayoutResource`](../../../core/resource/gpu-bind-group-layout-resource/classes/GPUBindGroupLayoutResource.md)

Defined in: [src/material/material-layout.ts:248](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L248)

获取或创建共享布局资源并增加引用计数。

#### Parameters

##### layout

[`MaterialBindGroupLayout`](MaterialBindGroupLayout.md)

编译后的材质绑定布局

#### Returns

[`GPUBindGroupLayoutResource`](../../../core/resource/gpu-bind-group-layout-resource/classes/GPUBindGroupLayoutResource.md)

共享的 `GPUBindGroupLayoutResource`

***

### clear()

> **clear**(): `void`

Defined in: [src/material/material-layout.ts:278](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L278)

释放全部共享布局资源并清空缓存（引擎销毁时调用）。

#### Returns

`void`

***

### getRefCount()

> **getRefCount**(`signature`): `number`

Defined in: [src/material/material-layout.ts:239](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L239)

查询某布局签名当前的引用计数（不存在返回 0）。

#### Parameters

##### signature

`string`

#### Returns

`number`

***

### release()

> **release**(`signature`): `void`

Defined in: [src/material/material-layout.ts:267](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L267)

减少引用计数；归零时释放并移除共享布局资源。

#### Parameters

##### signature

`string`

布局签名（[MaterialBindGroupLayout](MaterialBindGroupLayout.md).signature）

#### Returns

`void`
