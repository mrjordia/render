[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/raycast/ray-intersector](../README.md) / IntersectorFactory

# Type Alias: IntersectorFactory

> **IntersectorFactory** = (`target`) => [`RayIntersector`](../interfaces/RayIntersector.md) \| `null`

Defined in: [src/core/raycast/ray-intersector.ts:95](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/ray-intersector.ts#L95)

相交器工厂：由 `IntersectorRegistry` 在解析阶段调用一次（结果按组件缓存）。

## Parameters

### target

[`IntersectTarget`](../interfaces/IntersectTarget.md)

目标描述

## Returns

[`RayIntersector`](../interfaces/RayIntersector.md) \| `null`

相交器；返回 `null` 表示本层不做处理，交给后续解析层
