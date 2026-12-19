[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray](../README.md) / Ray

# Class: Ray

Defined in: [src/math/ray.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray.ts#L17)

射线（世界空间或模型空间；`t` 是沿 `direction` 的参数距离）。

## Remarks

`direction` **不要求归一化**：`|direction| = 1` 时 `t` 即世界距离；
把世界射线变换到模型空间时，起点按**点**变换（`M⁻¹·origin`），方向按**向量**变换
（只用上 3×3，不含平移与 `w` 除法），且**不做归一化**——此时 `t` 与原空间保持同一数值，
可直接与世界距离比较。

相交测试不内联在本类，见 `math/ray-intersect` 的 `raySphereAt` / `rayAabbRange` / `rayTriangleAt` /
`raySegmentAt` / `rayPointAt` / `rayPlaneAt`。
统一约定：**未命中返回 `-1`，命中返回 `t`（`tMin ≤ t ≤ tMax`）**。

## Constructors

### Constructor

> **new Ray**(): `Ray`

#### Returns

`Ray`

## Properties

### direction

> `readonly` **direction**: [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/ray.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray.ts#L21)

射线方向（默认指向 `-Z`；不要求归一化，见类说明）。

***

### origin

> `readonly` **origin**: [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/ray.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray.ts#L19)

射线起点。

***

### tMax

> **tMax**: `number` = `Infinity`

Defined in: [src/math/ray.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray.ts#L25)

最远命中距离上限（默认无穷大）。

***

### tMin

> **tMin**: `number` = `0`

Defined in: [src/math/ray.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray.ts#L23)

最近命中距离下限（默认 0）。

## Methods

### copy()

> **copy**(`other`): `Ray`

Defined in: [src/math/ray.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray.ts#L52)

复制另一条射线的全部参数。

#### Parameters

##### other

`Ray`

源射线

#### Returns

`Ray`

自身，支持链式调用

***

### getPointAt()

> **getPointAt**(`t`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/ray.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray.ts#L57)

取射线上一点：`origin + direction * t`

#### Parameters

##### t

`number`

##### out

[`Vector3`](../../vector3/classes/Vector3.md)

#### Returns

[`Vector3`](../../vector3/classes/Vector3.md)

***

### set()

> **set**(`origin`, `direction`, `tMin?`, `tMax?`): `Ray`

Defined in: [src/math/ray.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray.ts#L35)

设置射线参数。

#### Parameters

##### origin

[`Vector3`](../../vector3/classes/Vector3.md)

起点

##### direction

[`Vector3`](../../vector3/classes/Vector3.md)

方向（不要求归一化，见类说明）

##### tMin?

`number` = `0`

最近距离下限，默认 0

##### tMax?

`number` = `Infinity`

最远距离上限，默认无穷大

#### Returns

`Ray`

自身，支持链式调用
