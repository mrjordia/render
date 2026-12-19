[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [shader/shader-manager](../README.md) / ShaderManager

# Class: ShaderManager

Defined in: [src/shader/shader-manager.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-manager.ts#L15)

着色器管理器：编译 / 缓存 GPU 着色器模块（含 WGSL 预处理与公共资源）。

## Remarks

`ShaderManager.get` 按顺序拼接多个命名 chunk，再交给 [ShaderPreprocessor](../../shader-preprocessor/classes/ShaderPreprocessor.md) 处理；
占位符由 [ShaderPublic](../../shader-public/classes/ShaderPublic.md) 与扩展 / `ShaderMaterial` schema 提供。
稳定公共 chunk 列表见 [ShaderLibrary](../../shader-library/classes/ShaderLibrary.md)；`registerShader` 注册外部着色器
应使用独立命名空间前缀，重复注册同名键会覆盖旧源。

## Constructors

### Constructor

> **new ShaderManager**(): `ShaderManager`

#### Returns

`ShaderManager`

## Methods

### get()

> `static` **get**(`shaderNames`, `defines?`, `shaderPublic?`): `string`

Defined in: [src/shader/shader-manager.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-manager.ts#L24)

#### Parameters

##### shaderNames

`string`[]

##### defines?

`string`[]

##### shaderPublic?

[`ShaderPublic`](../../shader-public/classes/ShaderPublic.md)

#### Returns

`string`

***

### has()

> `static` **has**(`name`): `boolean`

Defined in: [src/shader/shader-manager.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-manager.ts#L41)

是否已注册指定着色器（用于外部着色器注册的前置校验）

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### initialize()

> `static` **initialize**(): `void`

Defined in: [src/shader/shader-manager.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-manager.ts#L18)

#### Returns

`void`

***

### registerShader()

> `static` **registerShader**(`name`, `shader`): `void`

Defined in: [src/shader/shader-manager.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-manager.ts#L46)

#### Parameters

##### name

`string`

##### shader

`string`

#### Returns

`void`
