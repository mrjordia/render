[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / Lerp

# Function: Lerp()

> **Lerp**\<`T`\>(`a`, `b`, `t`, `out`): `T`

Defined in: [src/math/algebra.ts:592](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L592)

逐分量线性插值：`out = a + (b - a) * t`。

## Type Parameters

### T

`T` *extends* [`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md)

## Parameters

### a

`T`

起点图元

### b

`T`

终点图元

### t

`number`

插值系数（通常 `[0, 1]`）

### out

`T`

输出

## Returns

`T`

写入结果后的 `out`
