[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/clip-plane](../README.md) / packClipPlanes

# Function: packClipPlanes()

> **packClipPlanes**(`worldPlanes`, `localPlanes`, `out`, `options?`): [`ClipPlanePackResult`](../interfaces/ClipPlanePackResult.md)

Defined in: [src/material/clip-plane.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/clip-plane.ts#L80)

把裁剪平面打包进材质 UBO 暂存数组。

- 法线在打包时归一化（`d` 同步缩放），使 `d` 的物理量纲与世界单位一致；
- 非法平面（法线长度≈0 / 含非有限值）会被跳过且不计数，避免污染着色器；
- 超出配额的平面直接忽略（不报错），调用方可读取返回值做告警。

## Parameters

### worldPlanes

readonly [`Plane`](../../../math/plane/classes/Plane.md)[] \| `null` \| `undefined`

### localPlanes

readonly [`Plane`](../../../math/plane/classes/Plane.md)[] \| `null` \| `undefined`

### out

`Float32Array`

目标数组（通常是材质 UBO 的整块暂存数组）

### options?

[`ClipPlanePackOptions`](../interfaces/ClipPlanePackOptions.md) = `{}`

## Returns

[`ClipPlanePackResult`](../interfaces/ClipPlanePackResult.md)
