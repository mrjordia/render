[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/algebra](../README.md) / MultiplyScalar

# Function: MultiplyScalar()

> **MultiplyScalar**\<`T`\>(`a`, `b`, `out?`): `T`

Defined in: [src/math/algebra.ts:676](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/algebra.ts#L676)

图元与标量相乘：`out = a * b`。

## Type Parameters

### T

`T` *extends* [`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md)

## Parameters

### a

`T`

源图元

### b

`number`

标量

### out?

`T`

输出；省略时原地写回 `a`

## Returns

`T`

写入结果后的输出图元（省略 `out` 时为 `a`）
