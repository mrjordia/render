[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/plane](../README.md) / Plane

# Class: Plane

Defined in: [src/math/plane.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/plane.ts#L14)

平面：方程为 `normal · x + d = 0`（法线 + 常数项）。

## Remarks

以 `Float32Array(4)` 存储：`[nx, ny, nz, d]`，法线一般为单位向量。
视锥的 6 个裁剪面即由平面组成，见 `Frustum`。

## Extends

- [`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md)

## Constructors

### Constructor

> **new Plane**(`normalX?`, `normalY?`, `normalZ?`, `d?`): `Plane`

Defined in: [src/math/plane.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/plane.ts#L22)

#### Parameters

##### normalX?

`number`

法线 X，默认 0

##### normalY?

`number`

法线 Y，默认 1

##### normalZ?

`number`

法线 Z，默认 0

##### d?

`number`

常数项，默认 0

#### Returns

`Plane`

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

### d

#### Get Signature

> **get** **d**(): `number`

Defined in: [src/math/plane.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/plane.ts#L62)

平面方程常数项 `d`

##### Returns

`number`

#### Set Signature

> **set** **d**(`v`): `void`

Defined in: [src/math/plane.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/plane.ts#L66)

##### Parameters

###### v

`number`

##### Returns

`void`

***

### type

#### Get Signature

> **get** **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/plane.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/plane.ts#L30)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`type`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#type)

## Methods

### getNormal()

> **getNormal**(`out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/plane.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/plane.ts#L43)

读取平面法线。

#### Parameters

##### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出向量

#### Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入法线后的 `out`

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

### setNormal()

> **setNormal**(`normalX`, `normalY`, `normalZ`): `Plane`

Defined in: [src/math/plane.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/plane.ts#L54)

设置平面法线（不改变常数项 `d`）。

#### Parameters

##### normalX

`number`

法线 X

##### normalY

`number`

法线 Y

##### normalZ

`number`

法线 Z

#### Returns

`Plane`

自身，支持链式调用
