[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/color4](../README.md) / Color4

# Class: Color4

Defined in: [src/math/color4.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color4.ts#L11)

四通道颜色（r, g, b, a）。

## Remarks

在 [Color3](../../color3/classes/Color3.md) 基础上增加 alpha 通道，以 `Float32Array(4)` 存储；`a` 通常表示不透明度。

## Extends

- [`Color3`](../../color3/classes/Color3.md)

## Constructors

### Constructor

> **new Color4**(`r?`, `g?`, `b?`, `a?`): `Color4`

Defined in: [src/math/color4.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color4.ts#L19)

#### Parameters

##### r?

`number`

红色分量，默认 1

##### g?

`number`

绿色分量，默认 1

##### b?

`number`

蓝色分量，默认 1

##### a?

`number`

透明度分量，默认 1

#### Returns

`Color4`

#### Overrides

[`Color3`](../../color3/classes/Color3.md).[`constructor`](../../color3/classes/Color3.md#constructor)

## Properties

### elements

> `readonly` **elements**: `Float32Array`

Defined in: [src/math/abstract-algebra-primitive.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L17)

扁平数值存储；长度由子类 `init` 决定（如 Vector3 为 3、Matrix44 为 16）。

#### Inherited from

[`Color3`](../../color3/classes/Color3.md).[`elements`](../../color3/classes/Color3.md#elements)

## Accessors

### a

#### Get Signature

> **get** **a**(): `number`

Defined in: [src/math/color4.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color4.ts#L33)

透明度（alpha）分量

##### Returns

`number`

#### Set Signature

> **set** **a**(`a`): `void`

Defined in: [src/math/color4.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color4.ts#L36)

##### Parameters

###### a

`number`

##### Returns

`void`

***

### b

#### Get Signature

> **get** **b**(): `number`

Defined in: [src/math/color3.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L49)

蓝色分量

##### Returns

`number`

#### Set Signature

> **set** **b**(`b`): `void`

Defined in: [src/math/color3.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L52)

##### Parameters

###### b

`number`

##### Returns

`void`

#### Inherited from

[`Color3`](../../color3/classes/Color3.md).[`b`](../../color3/classes/Color3.md#b)

***

### g

#### Get Signature

> **get** **g**(): `number`

Defined in: [src/math/color3.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L42)

绿色分量

##### Returns

`number`

#### Set Signature

> **set** **g**(`g`): `void`

Defined in: [src/math/color3.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L45)

##### Parameters

###### g

`number`

##### Returns

`void`

#### Inherited from

[`Color3`](../../color3/classes/Color3.md).[`g`](../../color3/classes/Color3.md#g)

***

### r

#### Get Signature

> **get** **r**(): `number`

Defined in: [src/math/color3.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L35)

红色分量

##### Returns

`number`

#### Set Signature

> **set** **r**(`r`): `void`

Defined in: [src/math/color3.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L38)

##### Parameters

###### r

`number`

##### Returns

`void`

#### Inherited from

[`Color3`](../../color3/classes/Color3.md).[`r`](../../color3/classes/Color3.md#r)

***

### type

#### Get Signature

> **get** **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/color4.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color4.ts#L24)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`Color3`](../../color3/classes/Color3.md).[`type`](../../color3/classes/Color3.md#type)

## Methods

### set()

> **set**(...`elements`): `this`

Defined in: [src/math/abstract-algebra-primitive.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L34)

批量覆盖分量值（按顺序写入，未提供的分量保持不变）。

#### Parameters

##### elements

...`number`[]

依次写入的分量值

#### Returns

`this`

自身，支持链式调用

#### Inherited from

[`Color3`](../../color3/classes/Color3.md).[`set`](../../color3/classes/Color3.md#set)
