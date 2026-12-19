[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/pmrem](../README.md) / equirectUVToDirection

# Function: equirectUVToDirection()

> **equirectUVToDirection**(`u`, `v`): [`Vec3`](../type-aliases/Vec3.md)

Defined in: [src/environment/pmrem.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/pmrem.ts#L71)

equirect uv 转方向（`directionToEquirectUV` 的逆）。

## Parameters

### u

`number`

环绕坐标（`0..1`）

### v

`number`

纵向坐标（0 = 天顶）

## Returns

[`Vec3`](../type-aliases/Vec3.md)

单位方向向量
