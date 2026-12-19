[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/raycast/ray-hit](../README.md) / copyRayHit

# Function: copyRayHit()

> **copyRayHit**(`source`, `target`): [`RayHit`](../interfaces/RayHit.md)

Defined in: [src/core/raycast/ray-hit.ts:77](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/raycast/ray-hit.ts#L77)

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
