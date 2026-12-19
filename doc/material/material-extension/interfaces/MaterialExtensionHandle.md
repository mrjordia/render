[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-extension](../README.md) / MaterialExtensionHandle

# Interface: MaterialExtensionHandle\<TState\>

Defined in: [src/material/material-extension.ts:105](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L105)

已挂载扩展的操作句柄（用于更新扩展 uniform / 贴图与移除扩展）。

## Remarks

句柄由 `AbstractMeshMaterial.addExtension()` 返回，也可通过 `getExtension(name)` 获取；
扩展被移除后 `setUniform` / `getUniform` / `setTexture` / `getTexture` 会抛错，
`remove()` 返回 `false`。

## Type Parameters

### TState

`TState` = `unknown`

扩展自定义状态类型

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/material/material-extension.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L107)

扩展名称

***

### priority

> `readonly` **priority**: `number`

Defined in: [src/material/material-extension.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L109)

实际生效的优先级（未指定时为 0）

***

### state

> `readonly` **state**: `TState` \| `undefined`

Defined in: [src/material/material-extension.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L111)

每材质扩展状态（未提供 `createState` 时为 undefined）

## Methods

### getTexture()

> **getTexture**(`name`): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/material-extension.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L119)

读取扩展贴图当前引用（未设置时为 null）

#### Parameters

##### name

`string`

#### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

***

### getUniform()

> **getUniform**(`name`): `number` \| `number`[]

Defined in: [src/material/material-extension.ts:115](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L115)

读取扩展 uniform 字段当前值（按 [MaterialUniformInput](../../material-schema/type-aliases/MaterialUniformInput.md) 布局读取）

#### Parameters

##### name

`string`

#### Returns

`number` \| `number`[]

***

### remove()

> **remove**(): `boolean`

Defined in: [src/material/material-extension.ts:121](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L121)

从材质移除该扩展（等价于 `material.removeExtension(name)`）

#### Returns

`boolean`

***

### setTexture()

> **setTexture**(`name`, `texture`): `this`

Defined in: [src/material/material-extension.ts:117](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L117)

替换扩展贴图（仅失效 BindGroup；贴图归调用方所有，不由材质销毁）

#### Parameters

##### name

`string`

##### texture

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Returns

`this`

***

### setUniform()

> **setUniform**(`name`, `value`): `this`

Defined in: [src/material/material-extension.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L113)

更新扩展 uniform 字段（写入 CPU 缓冲并在已创建 GPU 缓冲时立即上传）

#### Parameters

##### name

`string`

##### value

[`MaterialUniformInput`](../../material-schema/type-aliases/MaterialUniformInput.md)

#### Returns

`this`
