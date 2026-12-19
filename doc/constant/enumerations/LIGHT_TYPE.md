[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / LIGHT\_TYPE

# Enumeration: LIGHT\_TYPE

Defined in: [src/constant.ts:269](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L269)

灯光类型（数值写入灯光 UBO，供着色器分支）。

## Enumeration Members

### AMBIENT

> **AMBIENT**: `0`

Defined in: [src/constant.ts:271](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L271)

环境光（无位置/方向，全局常亮）

***

### DIRECTIONAL

> **DIRECTIONAL**: `1`

Defined in: [src/constant.ts:273](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L273)

平行光（方向光，如太阳）

***

### POINT

> **POINT**: `2`

Defined in: [src/constant.ts:275](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L275)

点光源（全向，按距离衰减）

***

### SPOT

> **SPOT**: `3`

Defined in: [src/constant.ts:277](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L277)

聚光灯（带内外锥角）
