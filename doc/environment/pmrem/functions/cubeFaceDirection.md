[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [environment/pmrem](../README.md) / cubeFaceDirection

# Function: cubeFaceDirection()

> **cubeFaceDirection**(`face`, `u`, `v`): [`Vec3`](../type-aliases/Vec3.md)

Defined in: [src/environment/pmrem.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/environment/pmrem.ts#L34)

面内 uv（`-1..1`）转方向（与 `AbstractCubeTexture` 完全一致）。

## Parameters

### face

[`CubeFaceIndex`](../type-aliases/CubeFaceIndex.md)

cube face 索引

### u

`number`

面内 u（`-1..1`）

### v

`number`

面内 v（`-1..1`）

## Returns

[`Vec3`](../type-aliases/Vec3.md)

方向向量（单位化前）
