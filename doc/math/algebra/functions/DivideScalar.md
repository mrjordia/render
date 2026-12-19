[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / DivideScalar

# Function: DivideScalar()

> **DivideScalar**\<`T`\>(`a`, `b`, `out`): `T`

Defined in: [src/math/algebra.ts:304](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L304)

标量除法：`out = a / b`（`|b|` 接近 0 时输出零向量）。

## Type Parameters

### T

`T` *extends* [`AbstractAlgebraPrimitive`](../../abstract-algebra-primitive/classes/AbstractAlgebraPrimitive.md)

## Parameters

### a

`T`

被除数图元

### b

`number`

标量

### out

`T`

输出

## Returns

`T`

写入结果后的 `out`
