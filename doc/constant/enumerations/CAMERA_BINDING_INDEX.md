[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / CAMERA\_BINDING\_INDEX

# Enumeration: CAMERA\_BINDING\_INDEX

Defined in: [src/constant.ts:447](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L447)

Camera BindGroup（`@group(0)`）内的 binding 索引。

## Enumeration Members

### FOG

> **FOG**: `1`

Defined in: [src/constant.ts:454](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L454)

雾参数 UBO。
放在 camera 组内而不是新增 bind group：默认 `maxBindGroups = 4`
已被 camera/light/transform/material 用满。

***

### OUTPUT

> **OUTPUT**: `2`

Defined in: [src/constant.ts:456](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L456)

输出变换 UBO：exposure / toneMapping / flags（16B）

***

### VIEW\_PROJECTION\_MATRIX

> **VIEW\_PROJECTION\_MATRIX**: `0`

Defined in: [src/constant.ts:448](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L448)
