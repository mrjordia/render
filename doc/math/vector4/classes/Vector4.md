[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/vector4](../README.md) / Vector4

# Class: Vector4

Defined in: [src/math/vector4.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector4.ts#L11)

四维向量（x, y, z, w）。

## Remarks

分量以 `Float32Array(4)` 存储，常用于齐次坐标或与 `Color4` 等结构互转。

## Extends

- [`Vector3`](../../vector3/classes/Vector3.md)

## Constructors

### Constructor

> **new Vector4**(`x?`, `y?`, `z?`, `w?`): `Vector4`

Defined in: [src/math/vector4.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector4.ts#L19)

#### Parameters

##### x?

`number`

X 分量，默认 0

##### y?

`number`

Y 分量，默认 0

##### z?

`number`

Z 分量，默认 0

##### w?

`number`

W 分量，默认 0

#### Returns

`Vector4`

#### Overrides

[`Vector3`](../../vector3/classes/Vector3.md).[`constructor`](../../vector3/classes/Vector3.md#constructor)

## Properties

### elements

> `readonly` **elements**: `Float32Array`

Defined in: [src/math/abstract-algebra-primitive.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L17)

扁平数值存储；长度由子类 `init` 决定（如 Vector3 为 3、Matrix44 为 16）。

#### Inherited from

[`Vector3`](../../vector3/classes/Vector3.md).[`elements`](../../vector3/classes/Vector3.md#elements)

## Accessors

### type

#### Get Signature

> **get** **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/vector4.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector4.ts#L24)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`Vector3`](../../vector3/classes/Vector3.md).[`type`](../../vector3/classes/Vector3.md#type)

***

### w

#### Get Signature

> **get** **w**(): `number`

Defined in: [src/math/vector4.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector4.ts#L33)

W 分量

##### Returns

`number`

#### Set Signature

> **set** **w**(`w`): `void`

Defined in: [src/math/vector4.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector4.ts#L36)

##### Parameters

###### w

`number`

##### Returns

`void`

***

### x

#### Get Signature

> **get** **x**(): `number`

Defined in: [src/math/vector2.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector2.ts#L32)

X 分量

##### Returns

`number`

#### Set Signature

> **set** **x**(`x`): `void`

Defined in: [src/math/vector2.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector2.ts#L35)

##### Parameters

###### x

`number`

##### Returns

`void`

#### Inherited from

[`Vector3`](../../vector3/classes/Vector3.md).[`x`](../../vector3/classes/Vector3.md#x)

***

### y

#### Get Signature

> **get** **y**(): `number`

Defined in: [src/math/vector2.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector2.ts#L39)

Y 分量

##### Returns

`number`

#### Set Signature

> **set** **y**(`y`): `void`

Defined in: [src/math/vector2.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector2.ts#L42)

##### Parameters

###### y

`number`

##### Returns

`void`

#### Inherited from

[`Vector3`](../../vector3/classes/Vector3.md).[`y`](../../vector3/classes/Vector3.md#y)

***

### z

#### Get Signature

> **get** **z**(): `number`

Defined in: [src/math/vector3.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector3.ts#L33)

Z 分量

##### Returns

`number`

#### Set Signature

> **set** **z**(`z`): `void`

Defined in: [src/math/vector3.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector3.ts#L36)

##### Parameters

###### z

`number`

##### Returns

`void`

#### Inherited from

[`Vector3`](../../vector3/classes/Vector3.md).[`z`](../../vector3/classes/Vector3.md#z)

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

[`Vector3`](../../vector3/classes/Vector3.md).[`set`](../../vector3/classes/Vector3.md#set)
