[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [core/raycast/intersectors/point-intersectors](../README.md) / BillboardPointIntersector

# Class: BillboardPointIntersector

Defined in: [src/core/raycast/intersectors/point-intersectors.ts:89](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/point-intersectors.ts#L89)

billboard 点相交器（`PointsGeometry`：每实例一个面向相机的四边形）。

## Remarks

与 `shader/points/vertex.wgsl` 采用**同一套尺寸公式**，做到"所见即所得"：

```
size = pointSize × instanceSize
if (sizeMode === PERSPECTIVE) size /= distance(camera, center)
radius = size × 0.5 × √2      // 外接圆，覆盖四边形四个角
```

判定在世界空间完成（着色器也是在世界空间做 `right/up` 偏移），因此对任意缩放都正确。
返回的 `instanceIndex` / `primitiveIndex` 均为点序号。

## Implements

- [`RayIntersector`](../../../ray-intersector/interfaces/RayIntersector.md)

## Constructors

### Constructor

> **new BillboardPointIntersector**(): `BillboardPointIntersector`

#### Returns

`BillboardPointIntersector`

## Properties

### name

> `readonly` **name**: `"billboard-point"` = `'billboard-point'`

Defined in: [src/core/raycast/intersectors/point-intersectors.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/point-intersectors.ts#L91)

相交器名称（用于调试与统计）

#### Implementation of

[`RayIntersector`](../../../ray-intersector/interfaces/RayIntersector.md).[`name`](../../../ray-intersector/interfaces/RayIntersector.md#name)

## Methods

### intersect()

> **intersect**(`ctx`, `out`): `number`

Defined in: [src/core/raycast/intersectors/point-intersectors.ts:97](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/point-intersectors.ts#L97)

执行窄相位判定。

#### Parameters

##### ctx

[`RayIntersectContext`](../../../ray-intersector/interfaces/RayIntersectContext.md)

相交上下文（只读）

##### out

[`RayHit`](../../../ray-hit/interfaces/RayHit.md)

命中记录：命中时写入 `point` / `distance` / `normal` / `primitiveIndex` / `subMeshIndex` 等

#### Returns

`number`

命中距离 `t`（>= 0）；未命中返回 `-1`

#### Implementation of

[`RayIntersector`](../../../ray-intersector/interfaces/RayIntersector.md).[`intersect`](../../../ray-intersector/interfaces/RayIntersector.md#intersect)
