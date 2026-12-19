[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/raycast/ray-intersector](../README.md) / GeometryIntersectorProvider

# Interface: GeometryIntersectorProvider

Defined in: [src/core/raycast/ray-intersector.ts:104](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/ray-intersector.ts#L104)

几何体可通过该方法声明自己的相交器（结构类型探测，无需继承）

## Methods

### getIntersector()

> **getIntersector**(`raycaster`): [`RayIntersector`](RayIntersector.md) \| `null`

Defined in: [src/core/raycast/ray-intersector.ts:106](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/ray-intersector.ts#L106)

#### Parameters

##### raycaster

`unknown`

发起查询的实例（可用于共享上下文）

#### Returns

[`RayIntersector`](RayIntersector.md) \| `null`
