[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/pmrem](../README.md) / buildCubeMip0

# Function: buildCubeMip0()

> **buildCubeMip0**(`srcWidth`, `srcHeight`, `src`, `faceSize`): `Float32Array`\<`ArrayBufferLike`\>[]

Defined in: [src/environment/pmrem.ts:175](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/pmrem.ts#L175)

生成 mip0：equirect 转 cube（未过滤，粗糙度 0 保持镜面）。

## Parameters

### srcWidth

`number`

源 equirect 宽

### srcHeight

`number`

源 equirect 高

### src

`Float32Array`

源 RGBA float 数据

### faceSize

`number`

目标面边长

## Returns

`Float32Array`\<`ArrayBufferLike`\>[]

6 个面的 RGBA float 数组
