[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [environment/pmrem](../README.md) / importanceSampleGgx

# Function: importanceSampleGgx()

> **importanceSampleGgx**(`u1`, `u2`, `roughness`, `n`): [`Vec3`](../type-aliases/Vec3.md)

Defined in: [src/environment/pmrem.ts:253](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/environment/pmrem.ts#L253)

GGX 重要性采样得到的半程向量（Karis 版本，`a = roughness²`）。

## Parameters

### u1

`number`

Hammersley u1

### u2

`number`

Hammersley u2

### roughness

`number`

粗糙度

### n

[`Vec3`](../type-aliases/Vec3.md)

法线方向

## Returns

[`Vec3`](../type-aliases/Vec3.md)

世界空间半程向量
