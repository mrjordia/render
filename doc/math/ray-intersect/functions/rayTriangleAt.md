[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [math/ray-intersect](../README.md) / rayTriangleAt

# Function: rayTriangleAt()

> **rayTriangleAt**(`ray`, `ax`, `ay`, `az`, `bx`, `by`, `bz`, `cx`, `cy`, `cz`): `number`

Defined in: [src/math/ray-intersect.ts:169](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/math/ray-intersect.ts#L169)

射线 × 三角形（Möller–Trumbore，双面命中）。

## Parameters

### ray

[`Ray`](../../ray/classes/Ray.md)

射线

### ax

`number`

顶点 A X

### ay

`number`

顶点 A Y

### az

`number`

顶点 A Z

### bx

`number`

顶点 B X

### by

`number`

顶点 B Y

### bz

`number`

顶点 B Z

### cx

`number`

顶点 C X

### cy

`number`

顶点 C Y

### cz

`number`

顶点 C Z

## Returns

`number`

命中距离 `t`；未命中（平行 / 重心在外 / 超出 `tMin..tMax`）返回 -1

## Remarks

直接接收 9 个分量而不是 3 个 `Vector3`：精确拾取需在三角形循环里调用，
避免为每个三角形构造临时对象。

平行判定使用**尺度无关**判据 `sin²θ = det² / (|e1|²·|p|²) ≤ 1e-16`（即 `|sinθ| ≤ 1e-8`），
因此模型空间下传入未归一化的方向向量（含非均匀缩放带来的量级变化）时依然稳定；
退化三角形（`|e1| = 0`）与零方向会自然落到 `-1`。
