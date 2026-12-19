[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/raycast/ray-hit](../README.md) / copyRayHit

# Function: copyRayHit()

> **copyRayHit**(`source`, `target`): [`RayHit`](../interfaces/RayHit.md)

Defined in: [src/core/raycast/ray-hit.ts:77](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/ray-hit.ts#L77)

把命中记录逐字段复制到目标记录（`Vector3` 按值写入，不共享引用）。

## Parameters

### source

[`RayHit`](../interfaces/RayHit.md)

源记录

### target

[`RayHit`](../interfaces/RayHit.md)

目标记录

## Returns

[`RayHit`](../interfaces/RayHit.md)

写入后的 `target`
