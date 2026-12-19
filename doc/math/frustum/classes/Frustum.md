[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/frustum](../README.md) / Frustum

# Class: Frustum

Defined in: [src/math/frustum.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/frustum.ts#L24)

视锥体：由 6 个裁剪面（[FrustumPlane](../enumerations/FrustumPlane.md)）组成的平截头体，用于视锥剔除。

## Remarks

以 `Float32Array(24)` 存储，每 4 个分量为一个 [Plane](../../plane/classes/Plane.md)（法线 xyz + 常数项 d），
索引顺序见 [FrustumPlane](../enumerations/FrustumPlane.md)。通常由 View-Projection 矩阵经
`Algebra.FrustumFromViewProjection` 生成。

## Extends

- [`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md)

## Constructors

### Constructor

> **new Frustum**(`elements?`): `Frustum`

Defined in: [src/math/frustum.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/frustum.ts#L29)

#### Parameters

##### elements?

`ArrayLike`\<`number`\>

可选的 24 个初始分量（按 6 个平面顺序）；省略时初始化为 0

#### Returns

`Frustum`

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

Defined in: [src/math/frustum.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/frustum.ts#L38)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`type`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#type)

## Methods

### getPlane()

> **getPlane**(`plane`, `out`): [`Plane`](../../plane/classes/Plane.md)

Defined in: [src/math/frustum.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/frustum.ts#L52)

读取指定裁剪面。

#### Parameters

##### plane

[`FrustumPlane`](../enumerations/FrustumPlane.md)

裁剪面枚举

##### out

[`Plane`](../../plane/classes/Plane.md)

输出平面

#### Returns

[`Plane`](../../plane/classes/Plane.md)

写入后的平面 `out`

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

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`set`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#set)

***

### setPlane()

> **setPlane**(`plane`, `normalX`, `normalY`, `normalZ`, `d`): `void`

Defined in: [src/math/frustum.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/frustum.ts#L67)

设置指定裁剪面。

#### Parameters

##### plane

[`FrustumPlane`](../enumerations/FrustumPlane.md)

裁剪面枚举

##### normalX

`number`

法线 X

##### normalY

`number`

法线 Y

##### normalZ

`number`

法线 Z

##### d

`number`

常数项

#### Returns

`void`
