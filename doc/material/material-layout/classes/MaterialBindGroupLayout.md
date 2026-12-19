[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-layout](../README.md) / MaterialBindGroupLayout

# Class: MaterialBindGroupLayout

Defined in: [src/material/material-layout.ts:135](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L135)

编译后的材质绑定布局：包含确定的 layout descriptor、布局签名和绑定项校验。

## Constructors

### Constructor

> **new MaterialBindGroupLayout**(`items`, `label?`): `MaterialBindGroupLayout`

Defined in: [src/material/material-layout.ts:147](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L147)

#### Parameters

##### items

readonly [`MaterialBindingLayoutItem`](../interfaces/MaterialBindingLayoutItem.md)[]

##### label?

`string` = `'MaterialBindGroupLayout'`

#### Returns

`MaterialBindGroupLayout`

## Properties

### descriptor

> `readonly` **descriptor**: `GPUBindGroupLayoutDescriptor`

Defined in: [src/material/material-layout.ts:139](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L139)

可直接用于创建 `GPUBindGroupLayoutResource` 的描述符

***

### items

> `readonly` **items**: readonly [`MaterialBindingLayoutItem`](../interfaces/MaterialBindingLayoutItem.md)[]

Defined in: [src/material/material-layout.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L137)

按 binding 升序排列的绑定项

***

### samplerCount

> `readonly` **samplerCount**: `number`

Defined in: [src/material/material-layout.ts:145](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L145)

采样器槽数量（含默认共享采样器）

***

### signature

> `readonly` **signature**: `string`

Defined in: [src/material/material-layout.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L141)

确定性布局签名（用于管线 / 布局共享缓存键；不含 label）

***

### textureCount

> `readonly` **textureCount**: `number`

Defined in: [src/material/material-layout.ts:143](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L143)

自定义贴图槽数量

## Methods

### createBindGroup()

> **createBindGroup**(`layout`, `resources`, `label?`): `GPUBindGroup`

Defined in: [src/material/material-layout.ts:189](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L189)

使用现有 GPU 设备创建 `GPUBindGroup`（调用方负责确保资源与设备状态一致）

#### Parameters

##### layout

`GPUBindGroupLayout`

##### resources

`ReadonlyMap`\<`number`, `GPUBindingResource`\>

##### label?

`string` = `'MaterialBindGroup'`

#### Returns

`GPUBindGroup`

***

### createEntries()

> **createEntries**(`resources`): `GPUBindGroupEntry`[]

Defined in: [src/material/material-layout.ts:178](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L178)

按布局项顺序解析绑定资源，生成 `GPUBindGroupEntry` 数组。

#### Parameters

##### resources

`ReadonlyMap`\<`number`, `GPUBindingResource`\>

binding 编号到 GPU 资源的映射；缺少任一槽位时抛错

#### Returns

`GPUBindGroupEntry`[]
