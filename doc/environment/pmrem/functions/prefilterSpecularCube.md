[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/pmrem](../README.md) / prefilterSpecularCube

# Function: prefilterSpecularCube()

> **prefilterSpecularCube**(`srcWidth`, `srcHeight`, `src`, `faceSize`, `options?`): `Float32Array`\<`ArrayBufferLike`\>[][]

Defined in: [src/environment/pmrem.ts:280](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/pmrem.ts#L280)

生成完整的 specular cube mip 链（`mips[mip][face]`，每层 RGBA float）。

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

mip0 面边长

### options?

#### mipCount?

`number`

mip 级数（默认按 faceSize 推导）

#### samples?

`number`[]

覆盖默认采样表（索引对应 mip；mip0 项被忽略）

## Returns

`Float32Array`\<`ArrayBufferLike`\>[][]

`mips[mip][face]` 二维数组
