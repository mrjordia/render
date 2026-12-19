[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [shader/shader-public](../README.md) / ShaderPublic

# Class: ShaderPublic

Defined in: [src/shader/shader-public.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-public.ts#L28)

着色器公共资源：提供模板替换所需的公共绑定 / 键（实现 [DestroyableResource](../../../util/destroyable/interfaces/DestroyableResource.md)）。

## Remarks

内置保留占位符键定义于 [SHADER\_PUBLIC\_RESERVE\_KEY](../../../constant/enumerations/SHADER_PUBLIC_RESERVE_KEY.md)（bind group / binding 索引、常量上限、
顶点属性 location 等），不允许材质或扩展覆盖。自定义占位符键应使用自身命名空间前缀，
避免与其他扩展或引擎内置键冲突。

## Implements

- [`DestroyableResource`](../../../util/destroyable/interfaces/DestroyableResource.md)

## Constructors

### Constructor

> **new ShaderPublic**(...`items`): `ShaderPublic`

Defined in: [src/shader/shader-public.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-public.ts#L32)

#### Parameters

##### items

...\[`string`, `string` \| `number`\][]

#### Returns

`ShaderPublic`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/shader/shader-public.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-public.ts#L87)

#### Returns

`void`

#### Implementation of

[`DestroyableResource`](../../../util/destroyable/interfaces/DestroyableResource.md).[`destroy`](../../../util/destroyable/interfaces/DestroyableResource.md#destroy)

***

### get()

> **get**(`key`): `string` \| `number`

Defined in: [src/shader/shader-public.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-public.ts#L75)

#### Parameters

##### key

`string`

#### Returns

`string` \| `number`

***

### set()

> **set**(`key`, `value`): `void`

Defined in: [src/shader/shader-public.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-public.ts#L79)

#### Parameters

##### key

`string`

##### value

`string` \| `number`

#### Returns

`void`
