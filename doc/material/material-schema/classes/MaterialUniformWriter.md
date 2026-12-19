[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-schema](../README.md) / MaterialUniformWriter

# Class: MaterialUniformWriter

Defined in: [src/material/material-schema.ts:436](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L436)

材质 uniform CPU 写入器：按编译后的 WGSL 布局打包字段并生成可写入 `GPUBufferResource` 的字节数据。

## Remarks

矩阵输入按列主序；`mat3` 每列占 16 字节（第 4 个分量保留填充）。
内部保存完整 CPU 字节数据，材质克隆可直接复制，设备丢失恢复时可整块回放。
未提供默认值的字段初始为 0。

低层 `AbstractMaterial` 子类可组合使用本写入器与 `MaterialBindGroupLayoutBuilder` /
`buildMaterialResourceBindGroupLayout` 声明绑定布局，并通过 `initUniformBufferResource()` /
`writeUniformBufferData()` 管理对应 UBO 生命周期与设备丢失回放。

## Constructors

### Constructor

> **new MaterialUniformWriter**(`layout`, `data?`): `MaterialUniformWriter`

Defined in: [src/material/material-schema.ts:445](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L445)

#### Parameters

##### layout

[`MaterialUniformLayout`](../interfaces/MaterialUniformLayout.md)

编译后的 uniform 布局

##### data?

`Uint8Array`\<`ArrayBufferLike`\>

可选初始字节数据（长度必须等于 `layout.size`）；提供时不再应用默认值

#### Returns

`MaterialUniformWriter`

## Properties

### layout

> `readonly` **layout**: [`MaterialUniformLayout`](../interfaces/MaterialUniformLayout.md)

Defined in: [src/material/material-schema.ts:437](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L437)

## Accessors

### data

#### Get Signature

> **get** **data**(): `Uint8Array`

Defined in: [src/material/material-schema.ts:468](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L468)

完整 CPU 字节数据（长度 = `layout.size`），可直接传给 `GPUBufferResource.write`。

##### Returns

`Uint8Array`

***

### fieldCount

#### Get Signature

> **get** **fieldCount**(): `number`

Defined in: [src/material/material-schema.ts:473](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L473)

字段数量

##### Returns

`number`

## Methods

### clear()

> **clear**(): `this`

Defined in: [src/material/material-schema.ts:511](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L511)

清零全部字节（不重新应用默认值）。

#### Returns

`this`

***

### clone()

> **clone**(): `MaterialUniformWriter`

Defined in: [src/material/material-schema.ts:517](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L517)

复制一份独立写入器（含当前字节数据）。

#### Returns

`MaterialUniformWriter`

***

### get()

> **get**(`name`): `number` \| `number`[]

Defined in: [src/material/material-schema.ts:502](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L502)

读取字段当前值。

#### Parameters

##### name

`string`

#### Returns

`number` \| `number`[]

标量返回 number；向量 / 矩阵返回分量数组（列主序，mat3 返回 9 个分量）

***

### set()

> **set**(`name`, `value`): `this`

Defined in: [src/material/material-schema.ts:481](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L481)

设置字段值。

#### Parameters

##### name

`string`

##### value

[`MaterialUniformInput`](../type-aliases/MaterialUniformInput.md)

#### Returns

`this`

#### Throws

字段不存在、值格式/分量数量错误、非法数值时抛错

***

### setMany()

> **setMany**(`values`): `this`

Defined in: [src/material/material-schema.ts:491](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-schema.ts#L491)

批量设置字段值（对每个字段调用 [set](#set)）。

#### Parameters

##### values

`Readonly`\<`Record`\<`string`, [`MaterialUniformInput`](../type-aliases/MaterialUniformInput.md)\>\>

#### Returns

`this`
