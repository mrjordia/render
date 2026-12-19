[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/clip-plane](../README.md) / ClipPlanePackOptions

# Interface: ClipPlanePackOptions

Defined in: [src/material/clip-plane.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/clip-plane.ts#L51)

裁剪平面打包（写入材质 UBO）选项。

## Properties

### epsilon?

> `optional` **epsilon?**: `number`

Defined in: [src/material/clip-plane.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/clip-plane.ts#L55)

边缘 epsilon，用于抑制共面 z-fighting

***

### floatOffset?

> `optional` **floatOffset?**: `number`

Defined in: [src/material/clip-plane.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/clip-plane.ts#L57)

写入 `out` 的起始 float 下标（默认 clip 块基址）

***

### intersection?

> `optional` **intersection?**: `boolean`

Defined in: [src/material/clip-plane.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/clip-plane.ts#L53)

平面组合语义：false=并集（任一平面外即丢弃），true=交集（全部平面外才丢弃）
