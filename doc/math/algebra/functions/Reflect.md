[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [math/algebra](../README.md) / Reflect

# Function: Reflect()

> **Reflect**(`v`, `normal`, `out`): [`Vector3`](../../vector3/classes/Vector3.md)

Defined in: [src/math/algebra.ts:987](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/math/algebra.ts#L987)

求 `v` 关于法线的反射向量（`normal` 应归一化）：`out = v - 2 * dot(v, n) * n`。

## Parameters

### v

[`Vector3`](../../vector3/classes/Vector3.md)

入射向量

### normal

[`Vector3`](../../vector3/classes/Vector3.md)

反射面法线（应归一化）

### out

[`Vector3`](../../vector3/classes/Vector3.md)

输出

## Returns

[`Vector3`](../../vector3/classes/Vector3.md)

写入结果后的 `out`
