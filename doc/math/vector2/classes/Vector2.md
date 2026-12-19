[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/vector2](../README.md) / Vector2

# Class: Vector2

Defined in: [src/math/vector2.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector2.ts#L11)

二维向量（x, y）。

## Remarks

分量以 `Float32Array(2)` 存储；与 `Algebra` 中的函数配合做原地运算。

## Extends

- [`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md)

## Extended by

- [`Vector3`](../../vector3/classes/Vector3.md)

## Constructors

### Constructor

> **new Vector2**(`x?`, `y?`): `Vector2`

Defined in: [src/math/vector2.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector2.ts#L17)

#### Parameters

##### x?

`number`

X 分量，默认 0

##### y?

`number`

Y 分量，默认 0

#### Returns

`Vector2`

#### Overrides

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`constructor`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#constructor)

## Properties

### elements

> `readonly` **elements**: `Float32Array`

Defined in: [src/math/abstract-algebra-primitive.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L17)

扁平数值存储；长度由子类 `init` 决定（如 Vector3 为 3、Matrix44 为 16）。

#### Inherited from

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`elements`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#elements)

## Accessors

### type

#### Get Signature

> **get** **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/vector2.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/vector2.ts#L23)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`type`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#type)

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

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`set`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#set)
