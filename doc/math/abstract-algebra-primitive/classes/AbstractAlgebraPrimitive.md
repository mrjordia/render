[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/abstract-algebra-primitive](../README.md) / AbstractAlgebraPrimitive

# Abstract Class: AbstractAlgebraPrimitive

Defined in: [src/math/abstract-algebra-primitive.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L14)

代数图元抽象基类。

## Remarks

所有数学图元（向量、颜色、矩阵、四元数、包围体等）都以一段扁平 `Float32Array`
作为底层存储，便于直接上传到 GPU 或参与 `Algebra` 中的原地运算。
子类通过实现受保护的 `init` 决定分量个数与默认值，通过 `type` 暴露
[ALGEBRA\_PRIMITIVE\_TYPE](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md) 以便泛型运算分发。

## Extended by

- [`Aabb`](../../aabb/classes/Aabb.md)
- [`Frustum`](../../frustum/classes/Frustum.md)
- [`Plane`](../../plane/classes/Plane.md)
- [`Color3`](../../color3/classes/Color3.md)
- [`Matrix33`](../../matrix33/classes/Matrix33.md)
- [`Vector2`](../../vector2/classes/Vector2.md)

## Constructors

### Constructor

> **new AbstractAlgebraPrimitive**(): `AbstractAlgebraPrimitive`

Defined in: [src/math/abstract-algebra-primitive.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L19)

#### Returns

`AbstractAlgebraPrimitive`

## Properties

### elements

> `readonly` **elements**: `Float32Array`

Defined in: [src/math/abstract-algebra-primitive.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L17)

扁平数值存储；长度由子类 `init` 决定（如 Vector3 为 3、Matrix44 为 16）。

## Accessors

### type

#### Get Signature

> **get** `abstract` **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/abstract-algebra-primitive.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/abstract-algebra-primitive.ts#L24)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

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
