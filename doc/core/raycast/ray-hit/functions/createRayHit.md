[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/ray-hit](../README.md) / createRayHit

# Function: createRayHit()

> **createRayHit**(): [`RayHit`](../interfaces/RayHit.md)

Defined in: [src/core/raycast/ray-hit.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/ray-hit.ts#L59)

创建一个空命中记录（`entity` / `component` 由调用方在写入前补齐）。

## Returns

[`RayHit`](../interfaces/RayHit.md)

空的命中记录

## Remarks

主要供 `Raycaster` 内部与自定义相交器使用；外部通常只需读取 `pick()` 的返回值。
