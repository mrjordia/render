[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/matrix44](../README.md) / Matrix44

# Class: Matrix44

Defined in: [src/math/matrix44.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/matrix44.ts#L12)

4×4 矩阵（列主序存储）。

## Remarks

`elements` 按列主序排列，共 16 个分量，可直接作为 WGSL `mat4x4<f32>` 上传。
默认值为单位矩阵；引擎中的世界变换与 View-Projection 均使用该类型。

## Extends

- [`Matrix33`](../../matrix33/classes/Matrix33.md)

## Constructors

### Constructor

> **new Matrix44**(): `Matrix44`

Defined in: [src/math/abstract-algebra-primitive.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L19)

#### Returns

`Matrix44`

#### Inherited from

[`Matrix33`](../../matrix33/classes/Matrix33.md).[`constructor`](../../matrix33/classes/Matrix33.md#constructor)

## Properties

### elements

> `readonly` **elements**: `Float32Array`

Defined in: [src/math/abstract-algebra-primitive.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L17)

扁平数值存储；长度由子类 `init` 决定（如 Vector3 为 3、Matrix44 为 16）。

#### Inherited from

[`Matrix33`](../../matrix33/classes/Matrix33.md).[`elements`](../../matrix33/classes/Matrix33.md#elements)

## Accessors

### type

#### Get Signature

> **get** **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/matrix44.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/matrix44.ts#L14)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`Matrix33`](../../matrix33/classes/Matrix33.md).[`type`](../../matrix33/classes/Matrix33.md#type)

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

[`Matrix33`](../../matrix33/classes/Matrix33.md).[`set`](../../matrix33/classes/Matrix33.md#set)

***

### setColumn()

> **setColumn**(`index`, `e1`, `e2`, `e3`, `e4`): `Matrix44`

Defined in: [src/math/matrix44.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/matrix44.ts#L53)

按「列」设置矩阵元素（列主序下对应连续 4 个分量）。

#### Parameters

##### index

`number`

列号（0..3）

##### e1

`number`

第 0 行

##### e2

`number`

第 1 行

##### e3

`number`

第 2 行

##### e4

`number`

第 3 行

#### Returns

`Matrix44`

自身，支持链式调用

***

### setRow()

> **setRow**(`rowIndex`, `e1`, `e2`, `e3`, `e4`): `Matrix44`

Defined in: [src/math/matrix44.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/matrix44.ts#L36)

按「行」设置矩阵元素（内部按列主序换算到正确的存储位置）。

#### Parameters

##### rowIndex

`number`

行号（0..3）

##### e1

`number`

第 0 列

##### e2

`number`

第 1 列

##### e3

`number`

第 2 列

##### e4

`number`

第 3 列

#### Returns

`Matrix44`

自身，支持链式调用
