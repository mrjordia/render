[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/quaternion](../README.md) / Quaternion

# Class: Quaternion

Defined in: [src/math/quaternion.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/quaternion.ts#L13)

四元数（x, y, z, w），用于表示三维旋转。

## Remarks

采用 `(x, y, z, w)` 存储，`w` 为标量部分；默认值为单位四元数 `(0, 0, 0, 1)`。
旋转相关运算（插值、矩阵互转、向量旋转等）见 `Algebra` 的 `QuatToMat33`、
`SlerpQuat`、`RotateVecByQuat` 等函数。

## Extends

- [`Vector3`](../../vector3/classes/Vector3.md)

## Constructors

### Constructor

> **new Quaternion**(`x?`, `y?`, `z?`, `w?`): `Quaternion`

Defined in: [src/math/quaternion.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/quaternion.ts#L21)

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

标量（实部）分量，默认 1（单位四元数）

#### Returns

`Quaternion`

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

Defined in: [src/math/quaternion.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/quaternion.ts#L26)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`Vector3`](../../vector3/classes/Vector3.md).[`type`](../../vector3/classes/Vector3.md#type)

***

### w

#### Get Signature

> **get** **w**(): `number`

Defined in: [src/math/quaternion.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/quaternion.ts#L35)

标量（实部）分量

##### Returns

`number`

#### Set Signature

> **set** **w**(`w`): `void`

Defined in: [src/math/quaternion.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/quaternion.ts#L38)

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
