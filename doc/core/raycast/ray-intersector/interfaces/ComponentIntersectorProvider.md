[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/raycast/ray-intersector](../README.md) / ComponentIntersectorProvider

# Interface: ComponentIntersectorProvider

Defined in: [src/core/raycast/ray-intersector.ts:98](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/raycast/ray-intersector.ts#L98)

组件可通过该方法提供自己的相交器（结构类型探测，无需继承）

## Methods

### getIntersector()

> **getIntersector**(`raycaster`): [`RayIntersector`](RayIntersector.md) \| `null`

Defined in: [src/core/raycast/ray-intersector.ts:100](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/raycast/ray-intersector.ts#L100)

#### Parameters

##### raycaster

`unknown`

发起查询的实例（可用于共享上下文）

#### Returns

[`RayIntersector`](RayIntersector.md) \| `null`
