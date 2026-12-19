[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/geometry](../README.md) / Geometry

# Class: Geometry

Defined in: [src/math/geometry.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/geometry.ts#L36)

几何计算工具集（静态方法）。

## Remarks

提供视锥剔除、包围体（球 / AABB）构建等常用几何算法；
均为纯计算，内部复用临时对象以避免频繁分配。

## Constructors

### Constructor

> **new Geometry**(): `Geometry`

#### Returns

`Geometry`

## Methods

### aabbFrustumIntersect()

> `static` **aabbFrustumIntersect**(`worldMatrix`, `halfExt`, `frustum`): `boolean`

Defined in: [src/math/geometry.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/geometry.ts#L56)

判断带世界变换的 AABB 是否与视锥相交（保守测试）。

#### Parameters

##### worldMatrix

[`Matrix44`](../../matrix44/classes/Matrix44.md)

物体世界矩阵

##### halfExt

[`Vector3`](../../vector3/classes/Vector3.md)

AABB 半边长（本地空间）

##### frustum

[`Frustum`](../../frustum/classes/Frustum.md)

视锥

#### Returns

`boolean`

若 AABB 完全位于某个裁剪面外侧则返回 `false`

#### Remarks

AABB 以「世界矩阵 + 半边长」隐式表达；对 6 个裁剪面逐一做分离轴测试。
结果为「可能可见」：返回 `true` 不保证一定可见，但返回 `false` 一定不可见。

***

### computeAabbFromPositions()

> `static` **computeAabbFromPositions**(`positions`, `out`): [`Aabb`](../../aabb/classes/Aabb.md)

Defined in: [src/math/geometry.ts:198](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/geometry.ts#L198)

由顶点位置数组计算轴对齐包围盒（AABB）。

#### Parameters

##### positions

`number`[] \| `Float32Array`\<`ArrayBufferLike`\>

顶点位置（每 3 个数一个点）

##### out

[`Aabb`](../../aabb/classes/Aabb.md)

输出 AABB

#### Returns

[`Aabb`](../../aabb/classes/Aabb.md)

写入结果后的 `out`

***

### computeBoundingSphereFromPositions()

> `static` **computeBoundingSphereFromPositions**(`positions`, `out`): [`Sphere`](../../sphere/classes/Sphere.md)

Defined in: [src/math/geometry.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/geometry.ts#L91)

由顶点位置数组计算包围球。

#### Parameters

##### positions

`Float32Array`

顶点位置（每 3 个数一个点，通常为 `xyzxyz...`）

##### out

[`Sphere`](../../sphere/classes/Sphere.md)

输出包围球

#### Returns

[`Sphere`](../../sphere/classes/Sphere.md)

写入结果后的 `out`

#### Remarks

球心取 AABB 中心，半径取到最远顶点的距离（非最紧包围，但计算快，足够用于剔除）。

***

### computeBoundingSphereFromVectors()

> `static` **computeBoundingSphereFromVectors**(`points`, `out`): [`Sphere`](../../sphere/classes/Sphere.md)

Defined in: [src/math/geometry.ts:142](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/geometry.ts#L142)

由一组点计算包围球。

#### Parameters

##### points

[`Vector3`](../../vector3/classes/Vector3.md)[]

点集合

##### out

[`Sphere`](../../sphere/classes/Sphere.md)

输出包围球

#### Returns

[`Sphere`](../../sphere/classes/Sphere.md)

写入结果后的 `out`

#### Remarks

算法与 [Geometry.computeBoundingSphereFromPositions](#computeboundingspherefrompositions) 相同，输入为 `Vector3` 数组。

***

### frustumContainsSphere()

> `static` **frustumContainsSphere**(`frustum`, `sphere`): `boolean`

Defined in: [src/math/geometry.ts:182](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/geometry.ts#L182)

判断球是否在视锥内（保守，用于剔除粗筛）。

#### Parameters

##### frustum

[`Frustum`](../../frustum/classes/Frustum.md)

视锥

##### sphere

[`Sphere`](../../sphere/classes/Sphere.md)

包围球

#### Returns

`boolean`

若球完全位于任一裁剪面外侧则返回 `false`
