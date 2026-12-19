[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / FOG\_TYPE

# Enumeration: FOG\_TYPE

Defined in: [src/constant.ts:99](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L99)

雾类型。

数值会写入雾 UBO 的 `params.w`，着色器按 0/1/2 分支：
 - LINEAR：按 near/far 线性插值
 - EXPONENTIAL：FogExp2，`1 - exp(-(density·d)²)`（默认指数形式）
 - EXPONENTIAL_CLASSIC：经典指数，`1 - exp(-density·d)`

## Enumeration Members

### EXPONENTIAL

> **EXPONENTIAL**: `1`

Defined in: [src/constant.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L101)

***

### EXPONENTIAL\_CLASSIC

> **EXPONENTIAL\_CLASSIC**: `2`

Defined in: [src/constant.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L102)

***

### LINEAR

> **LINEAR**: `0`

Defined in: [src/constant.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L100)
