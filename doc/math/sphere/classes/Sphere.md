[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/sphere](../README.md) / Sphere

# Class: Sphere

Defined in: [src/math/sphere.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/sphere.ts#L12)

包围球（center.xyz + radius）。

## Remarks

以 `Float32Array(4)` 存储：`[0..2]` 为球心坐标，`[3]` 为半径；
常用于视锥剔除与射线拾取的粗筛。

## Extends

- [`Vector3`](../../vector3/classes/Vector3.md)

## Constructors

### Constructor

> **new Sphere**(`x?`, `y?`, `z?`, `radius?`): `Sphere`

Defined in: [src/math/sphere.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/sphere.ts#L20)

#### Parameters

##### x?

`number`

球心 X，默认 0

##### y?

`number`

球心 Y，默认 0

##### z?

`number`

球心 Z，默认 0

##### radius?

`number`

半径，默认 0.5

#### Returns

`Sphere`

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

### radius

#### Get Signature

> **get** **radius**(): `number`

Defined in: [src/math/sphere.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/sphere.ts#L34)

半径

##### Returns

`number`

#### Set Signature

> **set** **radius**(`radius`): `void`

Defined in: [src/math/sphere.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/sphere.ts#L37)

##### Parameters

###### radius

`number`

##### Returns

`void`

***

### type

#### Get Signature

> **get** **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/sphere.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/sphere.ts#L25)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`Vector3`](../../vector3/classes/Vector3.md).[`type`](../../vector3/classes/Vector3.md#type)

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

### getCenter()

> **getCenter**(`out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/sphere.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/sphere.ts#L46)

读取球心坐标。

#### Parameters

##### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出向量

#### Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入球心后的 `out`

***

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

***

### setCenter()

> **setCenter**(`x`, `y`, `z`): `this`

Defined in: [src/math/sphere.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/sphere.ts#L57)

设置球心坐标。

#### Parameters

##### x

`number`

球心 X

##### y

`number`

球心 Y

##### z

`number`

球心 Z

#### Returns

`this`

自身，支持链式调用
