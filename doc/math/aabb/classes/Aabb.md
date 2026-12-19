[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/aabb](../README.md) / Aabb

# Class: Aabb

Defined in: [src/math/aabb.ts:16](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L16)

轴对齐包围盒（AABB）：min(x, y, z) 与 max(x, y, z)。

## Remarks

以 `Float32Array(6)` 存储：`[minX, minY, minZ, maxX, maxY, maxZ]`。
默认构造为位于原点、半边长 `EPSILON` 的退化盒，便于后续做 min/max 合并。
常用于视锥剔除（`Geometry.aabbFrustumIntersect`）与射线拾取（`rayAabb`）。

## Extends

- [`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md)

## Constructors

### Constructor

> **new Aabb**(`minX?`, `minY?`, `minZ?`, `maxX?`, `maxY?`, `maxZ?`): `Aabb`

Defined in: [src/math/aabb.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L26)

#### Parameters

##### minX?

`number`

最小 X，默认 `-EPSILON`

##### minY?

`number`

最小 Y，默认 `-EPSILON`

##### minZ?

`number`

最小 Z，默认 `-EPSILON`

##### maxX?

`number`

最大 X，默认 `EPSILON`

##### maxY?

`number`

最大 Y，默认 `EPSILON`

##### maxZ?

`number`

最大 Z，默认 `EPSILON`

#### Returns

`Aabb`

#### Overrides

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`constructor`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#constructor)

## Properties

### elements

> `readonly` **elements**: `Float32Array`

Defined in: [src/math/abstract-algebra-primitive.ts:17](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/abstract-algebra-primitive.ts#L17)

扁平数值存储；长度由子类 `init` 决定（如 Vector3 为 3、Matrix44 为 16）。

#### Inherited from

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`elements`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#elements)

## Accessors

### maxX

#### Get Signature

> **get** **maxX**(): `number`

Defined in: [src/math/aabb.ts:60](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L60)

最大 X

##### Returns

`number`

#### Set Signature

> **set** **maxX**(`val`): `void`

Defined in: [src/math/aabb.ts:62](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L62)

##### Parameters

###### val

`number`

##### Returns

`void`

***

### maxY

#### Get Signature

> **get** **maxY**(): `number`

Defined in: [src/math/aabb.ts:65](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L65)

最大 Y

##### Returns

`number`

#### Set Signature

> **set** **maxY**(`val`): `void`

Defined in: [src/math/aabb.ts:67](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L67)

##### Parameters

###### val

`number`

##### Returns

`void`

***

### maxZ

#### Get Signature

> **get** **maxZ**(): `number`

Defined in: [src/math/aabb.ts:70](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L70)

最大 Z

##### Returns

`number`

#### Set Signature

> **set** **maxZ**(`val`): `void`

Defined in: [src/math/aabb.ts:72](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L72)

##### Parameters

###### val

`number`

##### Returns

`void`

***

### minX

#### Get Signature

> **get** **minX**(): `number`

Defined in: [src/math/aabb.ts:45](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L45)

最小 X

##### Returns

`number`

#### Set Signature

> **set** **minX**(`val`): `void`

Defined in: [src/math/aabb.ts:47](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L47)

##### Parameters

###### val

`number`

##### Returns

`void`

***

### minY

#### Get Signature

> **get** **minY**(): `number`

Defined in: [src/math/aabb.ts:50](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L50)

最小 Y

##### Returns

`number`

#### Set Signature

> **set** **minY**(`val`): `void`

Defined in: [src/math/aabb.ts:52](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L52)

##### Parameters

###### val

`number`

##### Returns

`void`

***

### minZ

#### Get Signature

> **get** **minZ**(): `number`

Defined in: [src/math/aabb.ts:55](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L55)

最小 Z

##### Returns

`number`

#### Set Signature

> **set** **minZ**(`val`): `void`

Defined in: [src/math/aabb.ts:57](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L57)

##### Parameters

###### val

`number`

##### Returns

`void`

***

### type

#### Get Signature

> **get** **type**(): [`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

Defined in: [src/math/aabb.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L36)

图元类型标识。

##### Returns

[`ALGEBRA_PRIMITIVE_TYPE`](../../../constant/enumerations/ALGEBRA_PRIMITIVE_TYPE.md)

#### Overrides

[`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md).[`type`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md#type)

## Methods

### getMax()

> **getMax**(`out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/aabb.ts:103](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L103)

读取最大角点（max.x, max.y, max.z）。

#### Parameters

##### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出向量

#### Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入最大角点后的 `out`

***

### getMin()

> **getMin**(`out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/aabb.ts:79](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L79)

读取最小角点（min.x, min.y, min.z）。

#### Parameters

##### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出向量

#### Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入最小角点后的 `out`

***

### set()

> **set**(...`elements`): `this`

Defined in: [src/math/abstract-algebra-primitive.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/abstract-algebra-primitive.ts#L34)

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

### setMax()

> **setMax**(`x`, `y`, `z`): `Aabb`

Defined in: [src/math/aabb.ts:115](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L115)

设置最大角点。

#### Parameters

##### x

`number`

最大 X

##### y

`number`

最大 Y

##### z

`number`

最大 Z

#### Returns

`Aabb`

自身，支持链式调用

***

### setMin()

> **setMin**(`x`, `y`, `z`): `Aabb`

Defined in: [src/math/aabb.ts:91](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/aabb.ts#L91)

设置最小角点。

#### Parameters

##### x

`number`

最小 X

##### y

`number`

最小 Y

##### z

`number`

最小 Z

#### Returns

`Aabb`

自身，支持链式调用
