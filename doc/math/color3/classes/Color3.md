[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/color3](../README.md) / Color3

# Class: Color3

Defined in: [src/math/color3.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L12)

三通道颜色（r, g, b）。

## Remarks

分量通常位于 `[0, 1]`（线性空间或 sRGB 由使用处决定），以 `Float32Array(3)` 存储。
与 `Algebra` 提供的通用向量函数可互操作。

## Extends

- [`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md)

## Extended by

- [`Color4`](../../color4/classes/Color4.md)

## Constructors

### Constructor

> **new Color3**(`r?`, `g?`, `b?`): `Color3`

Defined in: [src/math/color3.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L19)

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

#### Returns

`Color3`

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

***

### type

#### Get Signature

> **get** **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/color3.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/color3.ts#L26)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`type`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#type)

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
